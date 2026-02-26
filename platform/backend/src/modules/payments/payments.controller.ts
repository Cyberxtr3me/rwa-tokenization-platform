import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { PaymentsService } from './payments.service';
import { Public } from '../../common/decorators/public.decorator';
import { Roles } from '../../common/decorators/roles.decorator';

@ApiTags('Payments')
@Controller('payments')
export class PaymentsController {
  constructor(private paymentsService: PaymentsService) {}

  @ApiBearerAuth()
  @Get(':id')
  @ApiOperation({ summary: 'Estado de un pago' })
  getStatus(@Param('id') id: string) {
    return this.paymentsService.getPaymentStatus(id);
  }

  @Public()
  @Post('webhook/mercadopago')
  @ApiOperation({ summary: 'Webhook MercadoPago' })
  mercadopagoWebhook(@Body() payload: Record<string, unknown>) {
    return this.paymentsService.handleMercadoPagoWebhook(payload);
  }

  @Public()
  @Post('webhook/stripe')
  @ApiOperation({ summary: 'Webhook Stripe' })
  stripeWebhook(@Body() payload: Record<string, unknown>) {
    return this.paymentsService.handleStripeWebhook(payload);
  }

  @ApiBearerAuth()
  @Post(':id/confirm')
  @Roles('PLATFORM_ADMIN')
  @ApiOperation({ summary: 'Confirmar pago manualmente (admin)' })
  confirm(@Param('id') id: string, @Body() dto: { externalId: string }) {
    return this.paymentsService.confirmPayment(id, dto.externalId);
  }
}
