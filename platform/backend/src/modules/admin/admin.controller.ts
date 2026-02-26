import { Controller, Get, Put, Body, Param } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { AdminService } from './admin.service';
import { Roles } from '../../common/decorators/roles.decorator';

@ApiTags('Admin')
@ApiBearerAuth()
@Controller('admin')
export class AdminController {
  constructor(private adminService: AdminService) {}

  @Get('dashboard')
  @Roles('PLATFORM_ADMIN')
  @ApiOperation({ summary: 'Estadisticas del dashboard admin' })
  getDashboard() {
    return this.adminService.getDashboardStats();
  }

  @Get('config')
  @Roles('PLATFORM_ADMIN')
  @ApiOperation({ summary: 'Configuracion de la plataforma' })
  getConfig() {
    return this.adminService.getPlatformConfig();
  }

  @Put('config/:key')
  @Roles('PLATFORM_ADMIN')
  @ApiOperation({ summary: 'Actualizar configuracion' })
  updateConfig(@Param('key') key: string, @Body() dto: { value: string }) {
    return this.adminService.updatePlatformConfig(key, dto.value);
  }
}
