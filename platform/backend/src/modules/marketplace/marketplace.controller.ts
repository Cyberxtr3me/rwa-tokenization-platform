import { Controller, Get, Post, Delete, Body, Param, Query } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { MarketplaceService } from './marketplace.service';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Public } from '../../common/decorators/public.decorator';

@ApiTags('Marketplace')
@Controller('marketplace')
export class MarketplaceController {
  constructor(private marketplaceService: MarketplaceService) {}

  @Public()
  @Get('orderbook/:projectId')
  @ApiOperation({ summary: 'Libro de ordenes de un proyecto' })
  getOrderBook(@Param('projectId') projectId: string) {
    return this.marketplaceService.getOrderBook(projectId);
  }

  @Public()
  @Get('trades/:projectId')
  @ApiOperation({ summary: 'Historial de operaciones' })
  getTradeHistory(@Param('projectId') projectId: string, @Query('limit') limit?: number) {
    return this.marketplaceService.getTradeHistory(projectId, limit);
  }

  @ApiBearerAuth()
  @Post('orders')
  @ApiOperation({ summary: 'Crear orden de compra/venta' })
  createOrder(
    @CurrentUser('id') userId: string,
    @Body() dto: { projectId: string; orderType: string; tokenAmount: number; pricePerToken: number },
  ) {
    return this.marketplaceService.createOrder(userId, dto);
  }

  @ApiBearerAuth()
  @Delete('orders/:id')
  @ApiOperation({ summary: 'Cancelar orden' })
  cancelOrder(@Param('id') id: string, @CurrentUser('id') userId: string) {
    return this.marketplaceService.cancelOrder(id, userId);
  }

  @ApiBearerAuth()
  @Get('orders/my')
  @ApiOperation({ summary: 'Mis ordenes' })
  myOrders(@CurrentUser('id') userId: string) {
    return this.marketplaceService.getMyOrders(userId);
  }
}
