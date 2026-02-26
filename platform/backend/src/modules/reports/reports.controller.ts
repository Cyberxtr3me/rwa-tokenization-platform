import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { ReportsService } from './reports.service';
import { Roles } from '../../common/decorators/roles.decorator';

@ApiTags('Reports')
@ApiBearerAuth()
@Controller('reports')
export class ReportsController {
  constructor(private reportsService: ReportsService) {}

  @Get('financial/:projectId')
  @ApiOperation({ summary: 'Reportes financieros de un proyecto' })
  getFinancialReports(@Param('projectId') projectId: string) {
    return this.reportsService.getFinancialReports(projectId);
  }

  @Post('financial/:projectId')
  @Roles('ADMINISTRATOR', 'PLATFORM_ADMIN')
  @ApiOperation({ summary: 'Crear reporte financiero' })
  createReport(@Param('projectId') projectId: string, @Body() dto: {
    period: string;
    type: string;
    revenue: number;
    expenses: number;
    netIncome: number;
    notes?: string;
  }) {
    return this.reportsService.createFinancialReport(projectId, dto);
  }

  @Get('investments/:projectId')
  @Roles('ASSET_OWNER', 'ADMINISTRATOR', 'PLATFORM_ADMIN')
  @ApiOperation({ summary: 'Resumen de inversiones por proyecto' })
  getInvestmentSummary(@Param('projectId') projectId: string) {
    return this.reportsService.getInvestmentSummary(projectId);
  }
}
