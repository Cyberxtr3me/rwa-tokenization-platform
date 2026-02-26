import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { AuditService } from './audit.service';
import { Roles } from '../../common/decorators/roles.decorator';

@ApiTags('Audit')
@ApiBearerAuth()
@Controller('audit')
export class AuditController {
  constructor(private auditService: AuditService) {}

  @Get('recent')
  @Roles('PLATFORM_ADMIN', 'COMPLIANCE')
  @ApiOperation({ summary: 'Registros de auditoria recientes' })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  getRecent(@Query('limit') limit?: number) {
    return this.auditService.findRecent(limit);
  }

  @Get('entity/:entity/:entityId')
  @Roles('PLATFORM_ADMIN', 'COMPLIANCE')
  @ApiOperation({ summary: 'Auditoria por entidad' })
  getByEntity(@Param('entity') entity: string, @Param('entityId') entityId: string) {
    return this.auditService.findByEntity(entity, entityId);
  }

  @Get('actor/:actorId')
  @Roles('PLATFORM_ADMIN', 'COMPLIANCE')
  @ApiOperation({ summary: 'Auditoria por actor' })
  getByActor(@Param('actorId') actorId: string, @Query() query: { page?: number; limit?: number }) {
    return this.auditService.findByActor(actorId, query);
  }
}
