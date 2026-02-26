import { Controller, Get, Post, Param, Body } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { DividendsService } from './dividends.service';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';

@ApiTags('Dividends')
@ApiBearerAuth()
@Controller('dividends')
export class DividendsController {
  constructor(private dividendsService: DividendsService) {}

  @Get('project/:projectId')
  @ApiOperation({ summary: 'Listar rondas de dividendos de un proyecto' })
  findByProject(@Param('projectId') projectId: string) {
    return this.dividendsService.findByProject(projectId);
  }

  @Get('my-claims')
  @ApiOperation({ summary: 'Mis dividendos reclamados' })
  myClaims(@CurrentUser('id') userId: string) {
    return this.dividendsService.findClaimsByUser(userId);
  }

  @Post('rounds')
  @Roles('PLATFORM_ADMIN', 'ADMINISTRATOR')
  @ApiOperation({ summary: 'Crear ronda de dividendos (admin)' })
  createRound(@Body() dto: { projectId: string; totalAmount: number; description: string; distributionType: string }) {
    return this.dividendsService.createRound(dto.projectId, dto);
  }

  @Post(':roundId/claim')
  @ApiOperation({ summary: 'Reclamar dividendos' })
  claim(@Param('roundId') roundId: string, @CurrentUser('id') userId: string) {
    return this.dividendsService.claimDividend(roundId, userId);
  }
}
