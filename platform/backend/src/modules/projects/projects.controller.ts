import { Controller, Get, Post, Put, Body, Param, Query } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { ProjectsService } from './projects.service';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Public } from '../../common/decorators/public.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { ListProjectsQueryDto } from './dto/list-projects-query.dto';

@ApiTags('Projects')
@Controller('projects')
export class ProjectsController {
  constructor(private projectsService: ProjectsService) {}

  @Public()
  @Get()
  @ApiOperation({ summary: 'Listar proyectos del marketplace' })
  @ApiQuery({ name: 'status', required: false })
  @ApiQuery({ name: 'assetType', required: false })
  @ApiQuery({ name: 'jurisdiction', required: false })
  @ApiQuery({ name: 'search', required: false })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'sortBy', required: false })
  @ApiQuery({ name: 'order', required: false, enum: ['asc', 'desc'] })
  findAll(@Query() query: ListProjectsQueryDto) {
    return this.projectsService.findAll(query);
  }

  @Public()
  @Get(':slug')
  @ApiOperation({ summary: 'Detalle de proyecto por slug' })
  findBySlug(@Param('slug') slug: string) {
    return this.projectsService.findBySlug(slug);
  }

  @ApiBearerAuth()
  @Post()
  @Roles('ASSET_OWNER', 'PLATFORM_ADMIN')
  @ApiOperation({ summary: 'Crear nuevo proyecto' })
  create(@CurrentUser('id') userId: string, @Body() dto: CreateProjectDto) {
    return this.projectsService.create(userId, dto);
  }

  @ApiBearerAuth()
  @Put(':id')
  @Roles('ASSET_OWNER', 'PLATFORM_ADMIN')
  @ApiOperation({ summary: 'Actualizar proyecto' })
  update(@Param('id') id: string, @CurrentUser('id') userId: string, @Body() dto: UpdateProjectDto) {
    return this.projectsService.update(id, userId, dto);
  }

  @ApiBearerAuth()
  @Post(':id/submit')
  @Roles('ASSET_OWNER')
  @ApiOperation({ summary: 'Enviar proyecto a revision' })
  submitForReview(@Param('id') id: string, @CurrentUser('id') userId: string) {
    return this.projectsService.submitForReview(id, userId);
  }

  @ApiBearerAuth()
  @Post(':id/approve')
  @Roles('PLATFORM_ADMIN', 'COMPLIANCE')
  @ApiOperation({ summary: 'Aprobar proyecto (admin)' })
  approve(@Param('id') id: string) {
    return this.projectsService.approve(id);
  }

  @ApiBearerAuth()
  @Post(':id/activate')
  @Roles('PLATFORM_ADMIN')
  @ApiOperation({ summary: 'Activar proyecto para inversiones (admin)' })
  activate(@Param('id') id: string) {
    return this.projectsService.activate(id);
  }
}
