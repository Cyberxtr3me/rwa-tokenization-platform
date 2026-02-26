import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class DocumentsService {
  private readonly logger = new Logger(DocumentsService.name);

  constructor(private prisma: PrismaService) {}

  async findByProject(projectId: string, isPublic?: boolean) {
    return this.prisma.projectDocument.findMany({
      where: { projectId, ...(isPublic !== undefined && { isPublic }) },
      orderBy: { createdAt: 'desc' },
    });
  }

  async uploadProjectDocument(projectId: string, data: { type: string; name: string; fileUrl: string; fileSize: number; isPublic: boolean }) {
    this.logger.log(`Document uploaded for project ${projectId}: ${data.name}`);

    return this.prisma.projectDocument.create({
      data: { projectId, ...data },
    });
  }

  async uploadUserDocument(userId: string, data: { type: string; fileName: string; fileUrl: string; fileSize: number; mimeType: string }) {
    this.logger.log(`Document uploaded for user ${userId}: ${data.type}`);

    return this.prisma.userDocument.create({
      data: { userId, ...data },
    });
  }
}
