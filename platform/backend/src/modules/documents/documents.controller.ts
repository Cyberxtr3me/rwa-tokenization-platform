import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { DocumentsService } from './documents.service';
import { Public } from '../../common/decorators/public.decorator';

@ApiTags('Documents')
@Controller('documents')
export class DocumentsController {
  constructor(private documentsService: DocumentsService) {}

  @Public()
  @Get('project/:projectId')
  @ApiOperation({ summary: 'Documentos publicos de un proyecto' })
  findByProject(@Param('projectId') projectId: string) {
    return this.documentsService.findByProject(projectId, true);
  }

  @ApiBearerAuth()
  @Post('project/:projectId')
  @ApiOperation({ summary: 'Subir documento a proyecto' })
  uploadProjectDoc(
    @Param('projectId') projectId: string,
    @Body() dto: { type: string; name: string; fileUrl: string; fileSize: number; isPublic: boolean },
  ) {
    return this.documentsService.uploadProjectDocument(projectId, dto);
  }
}
