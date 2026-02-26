import { Controller, Get, Post, Body } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { KycService } from './kyc.service';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Public } from '../../common/decorators/public.decorator';

@ApiTags('KYC')
@Controller('kyc')
export class KycController {
  constructor(private kycService: KycService) {}

  @ApiBearerAuth()
  @Get()
  @ApiOperation({ summary: 'Obtener estado de verificacion KYC' })
  getStatus(@CurrentUser('id') userId: string) {
    return this.kycService.getVerification(userId);
  }

  @ApiBearerAuth()
  @Post('initiate')
  @ApiOperation({ summary: 'Iniciar proceso de verificacion KYC' })
  initiate(@CurrentUser('id') userId: string) {
    return this.kycService.initiateVerification(userId);
  }

  @Public()
  @Post('webhook')
  @ApiOperation({ summary: 'Webhook del proveedor KYC' })
  webhook(@Body() payload: Record<string, unknown>) {
    return this.kycService.handleWebhook(payload);
  }
}
