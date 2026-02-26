import { Injectable, Logger, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class MarketplaceService {
  private readonly logger = new Logger(MarketplaceService.name);

  constructor(private prisma: PrismaService) {}

  async getOrderBook(projectId: string) {
    const [buyOrders, sellOrders] = await Promise.all([
      this.prisma.marketOrder.findMany({
        where: { projectId, orderType: 'BUY', status: { in: ['ACTIVE', 'PARTIALLY_FILLED'] } },
        orderBy: { pricePerToken: 'desc' },
        take: 50,
      }),
      this.prisma.marketOrder.findMany({
        where: { projectId, orderType: 'SELL', status: { in: ['ACTIVE', 'PARTIALLY_FILLED'] } },
        orderBy: { pricePerToken: 'asc' },
        take: 50,
      }),
    ]);

    return { buyOrders, sellOrders };
  }

  async createOrder(userId: string, data: { projectId: string; orderType: string; tokenAmount: number; pricePerToken: number }) {
    this.logger.log(`New ${data.orderType} order: user=${userId}, project=${data.projectId}, tokens=${data.tokenAmount}, price=${data.pricePerToken}`);

    return this.prisma.marketOrder.create({
      data: {
        userId,
        projectId: data.projectId,
        orderType: data.orderType as never,
        tokenAmount: data.tokenAmount,
        pricePerToken: data.pricePerToken,
        status: 'ACTIVE',
      },
    });
  }

  async cancelOrder(orderId: string, userId: string) {
    const order = await this.prisma.marketOrder.findUnique({ where: { id: orderId } });
    if (!order) throw new NotFoundException('Orden no encontrada');
    if (order.userId !== userId) throw new BadRequestException('No autorizado');
    if (!['ACTIVE', 'PARTIALLY_FILLED'].includes(order.status)) {
      throw new BadRequestException('La orden no se puede cancelar en este estado');
    }

    return this.prisma.marketOrder.update({
      where: { id: orderId },
      data: { status: 'CANCELLED' },
    });
  }

  async getMyOrders(userId: string) {
    return this.prisma.marketOrder.findMany({
      where: { userId },
      include: {
        project: { select: { id: true, name: true, tokenSymbol: true } },
        trades: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getTradeHistory(projectId: string, limit: number = 50) {
    return this.prisma.trade.findMany({
      where: { order: { projectId } },
      orderBy: { executedAt: 'desc' },
      take: limit,
    });
  }
}
