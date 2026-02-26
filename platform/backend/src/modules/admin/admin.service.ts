import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class AdminService {
  private readonly logger = new Logger(AdminService.name);

  constructor(private prisma: PrismaService) {}

  async getDashboardStats() {
    const [
      totalUsers,
      totalProjects,
      activeProjects,
      totalInvestments,
      pendingKyc,
    ] = await Promise.all([
      this.prisma.user.count(),
      this.prisma.project.count(),
      this.prisma.project.count({ where: { status: 'ACTIVE' } }),
      this.prisma.investment.count(),
      this.prisma.kycVerification.count({ where: { status: 'PENDING' } }),
    ]);

    const totalInvested = await this.prisma.investment.aggregate({
      _sum: { amount: true },
      where: { status: 'COMPLETED' },
    });

    return {
      totalUsers,
      totalProjects,
      activeProjects,
      totalInvestments,
      totalInvestedAmount: totalInvested._sum.amount || 0,
      pendingKyc,
    };
  }

  async getPlatformConfig() {
    return this.prisma.platformConfig.findMany();
  }

  async updatePlatformConfig(key: string, value: string) {
    this.logger.log(`Platform config updated: ${key}`);

    return this.prisma.platformConfig.upsert({
      where: { key },
      update: { value },
      create: { key, value },
    });
  }
}
