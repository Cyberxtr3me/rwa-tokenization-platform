import { Injectable, NotFoundException, BadRequestException, ForbiddenException, Logger } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateInvestmentDto } from './dto/create-investment.dto';

@Injectable()
export class InvestmentsService {
  private readonly logger = new Logger(InvestmentsService.name);

  constructor(private prisma: PrismaService) {}

  async create(userId: string, dto: CreateInvestmentDto) {
    const project = await this.prisma.project.findUnique({ where: { id: dto.projectId } });
    if (!project) throw new NotFoundException('Proyecto no encontrado');
    if (project.status !== 'ACTIVE') {
      throw new BadRequestException('El proyecto no esta aceptando inversiones');
    }
    if (dto.amount < Number(project.minimumInvestment)) {
      throw new BadRequestException(`Inversion minima: USD ${project.minimumInvestment}`);
    }

    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: { kycVerification: true },
    });
    if (!user?.kycVerification || user.kycVerification.status !== 'APPROVED') {
      throw new ForbiddenException('Debe completar la verificacion KYC');
    }

    const tokenAmount = Math.floor(dto.amount / Number(project.tokenPrice));

    this.logger.log(`New investment: user=${userId}, project=${dto.projectId}, amount=${dto.amount}, tokens=${tokenAmount}`);

    return this.prisma.investment.create({
      data: {
        userId,
        projectId: dto.projectId,
        amount: dto.amount,
        tokenAmount,
        pricePerToken: Number(project.tokenPrice),
        status: 'PENDING_PAYMENT',
        paymentMethod: dto.paymentMethod as never,
      },
    });
  }

  async findByUser(userId: string) {
    return this.prisma.investment.findMany({
      where: { userId },
      include: {
        project: {
          select: {
            id: true,
            name: true,
            slug: true,
            tokenSymbol: true,
            coverImageUrl: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findById(id: string) {
    const investment = await this.prisma.investment.findUnique({
      where: { id },
      include: {
        project: {
          select: {
            id: true,
            name: true,
            slug: true,
            tokenSymbol: true,
            tokenPrice: true,
          },
        },
        payment: true,
      },
    });
    if (!investment) throw new NotFoundException('Inversion no encontrada');
    return investment;
  }

  async getPortfolio(userId: string) {
    const investments = await this.prisma.investment.findMany({
      where: { userId, status: 'COMPLETED' },
      include: {
        project: { include: { token: true } },
      },
    });

    const holdings = investments.map((inv) => ({
      projectId: inv.projectId,
      projectName: inv.project.name,
      tokenSymbol: inv.project.tokenSymbol,
      tokenAmount: Number(inv.tokenAmount),
      investedAmount: Number(inv.amount),
      currentPrice: Number(inv.project.token?.priceUsd || inv.pricePerToken),
      currentValue: Number(inv.tokenAmount) * Number(inv.project.token?.priceUsd || inv.pricePerToken),
    }));

    const totalInvested = holdings.reduce((sum, h) => sum + h.investedAmount, 0);
    const totalCurrentValue = holdings.reduce((sum, h) => sum + h.currentValue, 0);

    return {
      totalInvested,
      totalCurrentValue,
      totalReturn: totalInvested > 0 ? ((totalCurrentValue - totalInvested) / totalInvested) * 100 : 0,
      holdings,
    };
  }

  async findByProject(projectId: string, params: { page?: number; limit?: number }) {
    const { page = 1, limit = 20 } = params;

    const [data, total] = await Promise.all([
      this.prisma.investment.findMany({
        where: { projectId },
        include: {
          user: { select: { id: true, firstName: true, lastName: true } },
        },
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.investment.count({ where: { projectId } }),
    ]);

    return {
      data,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }
}
