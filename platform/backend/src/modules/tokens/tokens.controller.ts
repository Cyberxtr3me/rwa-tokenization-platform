import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { TokensService } from './tokens.service';
import { Public } from '../../common/decorators/public.decorator';
import { Roles } from '../../common/decorators/roles.decorator';

@ApiTags('Tokens')
@Controller('tokens')
export class TokensController {
  constructor(private tokensService: TokensService) {}

  @Public()
  @Get('project/:projectId')
  @ApiOperation({ summary: 'Obtener token por proyecto' })
  findByProject(@Param('projectId') projectId: string) {
    return this.tokensService.findByProject(projectId);
  }

  @Public()
  @Get('contract/:address')
  @ApiOperation({ summary: 'Obtener token por direccion de contrato' })
  findByContract(@Param('address') address: string) {
    return this.tokensService.findByContract(address);
  }

  @ApiBearerAuth()
  @Post('deploy')
  @Roles('PLATFORM_ADMIN')
  @ApiOperation({ summary: 'Desplegar token en blockchain (admin)' })
  deploy(@Body() dto: { projectId: string; name: string; symbol: string; maxSupply: number; priceUsd: number }) {
    return this.tokensService.deployToken(dto.projectId, dto);
  }
}
