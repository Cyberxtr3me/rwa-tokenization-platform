import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { ComplianceService } from './compliance.service';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('Compliance')
@ApiBearerAuth()
@Controller('compliance')
export class ComplianceController {
  constructor(private complianceService: ComplianceService) {}

  @Get('eligibility/:projectId')
  @ApiOperation({ summary: 'Verificar elegibilidad de inversor' })
  checkEligibility(@CurrentUser('id') userId: string, @Param('projectId') projectId: string) {
    return this.complianceService.checkInvestorEligibility(userId, projectId);
  }

  @Get('reviews')
  @Roles('COMPLIANCE', 'PLATFORM_ADMIN')
  @ApiOperation({ summary: 'Proyectos pendientes de revision' })
  pendingReviews() {
    return this.complianceService.getPendingReviews();
  }

  @Get('kyc-queue')
  @Roles('COMPLIANCE', 'PLATFORM_ADMIN')
  @ApiOperation({ summary: 'Cola de verificaciones KYC' })
  kycQueue() {
    return this.complianceService.getKycQueue();
  }
}
