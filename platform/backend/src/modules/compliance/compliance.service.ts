import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class ComplianceService {
  private readonly logger = new Logger(ComplianceService.name);

  constructor(private prisma: PrismaService) {}

  async checkInvestorEligibility(userId: string, projectId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: { kycVerification: true },
    });

    const project = await this.prisma.project.findUnique({ where: { id: projectId } });

    const checks = {
      isActive: user?.isActive ?? false,
      kycApproved: user?.kycVerification?.status === 'APPROVED',
      hasWallet: !!user?.walletAddress,
      notPep: !(user?.kycVerification?.isPep ?? true),
      jurisdictionAllowed: true, // Implement jurisdiction-based restrictions
    };

    return {
      eligible: Object.values(checks).every(Boolean),
      checks,
    };
  }

  async getPendingReviews() {
    return this.prisma.project.findMany({
      where: { status: 'UNDER_REVIEW' },
      include: {
        owner: { select: { id: true, firstName: true, lastName: true, email: true } },
        documents: true,
      },
      orderBy: { updatedAt: 'asc' },
    });
  }

  async getKycQueue() {
    return this.prisma.kycVerification.findMany({
      where: { status: { in: ['PENDING', 'IN_PROGRESS'] } },
      include: {
        user: { select: { id: true, firstName: true, lastName: true, email: true } },
      },
      orderBy: { createdAt: 'asc' },
    });
  }
}
