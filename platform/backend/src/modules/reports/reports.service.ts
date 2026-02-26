import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class ReportsService {
  private readonly logger = new Logger(ReportsService.name);

  constructor(private prisma: PrismaService) {}

  async getFinancialReports(projectId: string) {
    return this.prisma.financialReport.findMany({
      where: { projectId },
      orderBy: { period: 'desc' },
    });
  }

  async createFinancialReport(projectId: string, data: {
    period: string;
    type: string;
    revenue: number;
    expenses: number;
    netIncome: number;
    notes?: string;
  }) {
    this.logger.log(`Financial report created for project ${projectId}: ${data.period}`);

    return this.prisma.financialReport.create({
      data: {
        projectId,
        ...data,
      },
    });
  }

  async getInvestmentSummary(projectId: string) {
    const investments = await this.prisma.investment.groupBy({
      by: ['status'],
      where: { projectId },
      _count: true,
      _sum: { amount: true },
    });

    return investments.map((inv) => ({
      status: inv.status,
      count: inv._count,
      totalAmount: inv._sum.amount,
    }));
  }
}
