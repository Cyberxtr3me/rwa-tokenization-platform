import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class KycService {
  private readonly logger = new Logger(KycService.name);

  constructor(private prisma: PrismaService) {}

  async getVerification(userId: string) {
    const verification = await this.prisma.kycVerification.findUnique({
      where: { userId },
    });
    if (!verification) throw new NotFoundException('Verificacion KYC no encontrada');
    return verification;
  }

  async initiateVerification(userId: string) {
    const existing = await this.prisma.kycVerification.findUnique({ where: { userId } });
    if (existing) {
      return this.prisma.kycVerification.update({
        where: { userId },
        data: { status: 'IN_PROGRESS' },
      });
    }

    this.logger.log(`KYC verification initiated for user ${userId}`);

    return this.prisma.kycVerification.create({
      data: {
        userId,
        status: 'IN_PROGRESS',
        level: 'NONE',
      },
    });
  }

  async updateStatus(userId: string, status: string, data?: Record<string, unknown>) {
    this.logger.log(`KYC status updated for user ${userId}: ${status}`);

    return this.prisma.kycVerification.update({
      where: { userId },
      data: {
        status: status as never,
        ...(data?.level && { level: data.level as never }),
        ...(data?.rejectionReason && { rejectionReason: data.rejectionReason as string }),
        ...(status === 'APPROVED' && { verifiedAt: new Date() }),
      },
    });
  }

  async handleWebhook(payload: Record<string, unknown>) {
    this.logger.log('Processing KYC webhook');
    // Process Sumsub or other KYC provider webhooks
    return { received: true };
  }
}
