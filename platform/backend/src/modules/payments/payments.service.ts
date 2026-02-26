import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class PaymentsService {
  private readonly logger = new Logger(PaymentsService.name);

  constructor(
    private prisma: PrismaService,
    private config: ConfigService,
  ) {}

  async createPayment(investmentId: string, provider: string, amount: number, currency: string) {
    this.logger.log(`Creating payment: investment=${investmentId}, provider=${provider}, amount=${amount} ${currency}`);

    return this.prisma.payment.create({
      data: {
        investmentId,
        provider,
        amount,
        currency,
        status: 'PENDING',
      },
    });
  }

  async handleMercadoPagoWebhook(payload: Record<string, unknown>) {
    this.logger.log('Processing MercadoPago webhook');
    // Process MercadoPago IPN notification
    return { received: true };
  }

  async handleStripeWebhook(payload: Record<string, unknown>) {
    this.logger.log('Processing Stripe webhook');
    // Process Stripe webhook event
    return { received: true };
  }

  async getPaymentStatus(paymentId: string) {
    const payment = await this.prisma.payment.findUnique({ where: { id: paymentId } });
    if (!payment) throw new NotFoundException('Pago no encontrado');
    return payment;
  }

  async confirmPayment(paymentId: string, externalId: string) {
    const payment = await this.prisma.payment.findUnique({
      where: { id: paymentId },
      include: { investment: true },
    });
    if (!payment) throw new NotFoundException('Pago no encontrado');

    await this.prisma.$transaction([
      this.prisma.payment.update({
        where: { id: paymentId },
        data: { status: 'APPROVED', externalId },
      }),
      this.prisma.investment.update({
        where: { id: payment.investmentId },
        data: { status: 'PAYMENT_RECEIVED' },
      }),
    ]);

    this.logger.log(`Payment confirmed: ${paymentId}, investment=${payment.investmentId}`);

    return { success: true };
  }
}
