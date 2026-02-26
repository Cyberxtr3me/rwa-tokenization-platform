import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class DividendsService {
  private readonly logger = new Logger(DividendsService.name);

  constructor(private prisma: PrismaService) {}

  async findByProject(projectId: string) {
    return this.prisma.dividendRound.findMany({
      where: { projectId },
      orderBy: { roundNumber: 'desc' },
      include: { _count: { select: { claims: true } } },
    });
  }

  async findClaimsByUser(userId: string) {
    return this.prisma.dividendClaim.findMany({
      where: { userId },
      include: {
        dividendRound: {
          include: {
            project: { select: { id: true, name: true, tokenSymbol: true } },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async createRound(projectId: string, data: { totalAmount: number; description: string; distributionType: string }) {
    const lastRound = await this.prisma.dividendRound.findFirst({
      where: { projectId },
      orderBy: { roundNumber: 'desc' },
    });

    const roundNumber = (lastRound?.roundNumber || 0) + 1;

    this.logger.log(`Creating dividend round ${roundNumber} for project ${projectId}: $${data.totalAmount}`);

    return this.prisma.dividendRound.create({
      data: {
        projectId,
        roundNumber,
        totalAmount: data.totalAmount,
        description: data.description,
        distributionType: data.distributionType,
        snapshotDate: new Date(),
      },
    });
  }

  async claimDividend(dividendRoundId: string, userId: string) {
    const round = await this.prisma.dividendRound.findUnique({ where: { id: dividendRoundId } });
    if (!round) throw new NotFoundException('Ronda de dividendos no encontrada');
    if (!round.isActive) throw new NotFoundException('Esta ronda de dividendos ya no esta activa');

    const existingClaim = await this.prisma.dividendClaim.findUnique({
      where: { dividendRoundId_userId: { dividendRoundId, userId } },
    });
    if (existingClaim) return existingClaim;

    // In production, calculate based on token balance at snapshot
    this.logger.log(`Dividend claim: user=${userId}, round=${dividendRoundId}`);

    return this.prisma.dividendClaim.create({
      data: {
        dividendRoundId,
        userId,
        amount: 0, // Calculate based on token balance
        tokenBalance: 0,
        claimedAt: new Date(),
      },
    });
  }
}
