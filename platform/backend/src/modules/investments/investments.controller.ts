import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { InvestmentsService } from './investments.service';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { CreateInvestmentDto } from './dto/create-investment.dto';

@ApiTags('Investments')
@ApiBearerAuth()
@Controller('investments')
export class InvestmentsController {
  constructor(private investmentsService: InvestmentsService) {}

  @Post()
  @ApiOperation({ summary: 'Crear nueva inversion' })
  create(@CurrentUser('id') userId: string, @Body() dto: CreateInvestmentDto) {
    return this.investmentsService.create(userId, dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar mis inversiones' })
  findAll(@CurrentUser('id') userId: string) {
    return this.investmentsService.findByUser(userId);
  }

  @Get('portfolio')
  @ApiOperation({ summary: 'Resumen de portfolio' })
  getPortfolio(@CurrentUser('id') userId: string) {
    return this.investmentsService.getPortfolio(userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Detalle de una inversion' })
  findOne(@Param('id') id: string) {
    return this.investmentsService.findById(id);
  }
}
