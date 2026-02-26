import { Injectable, NotFoundException, ForbiddenException, Logger } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Prisma } from '@prisma/client';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { ListProjectsQueryDto } from './dto/list-projects-query.dto';

@Injectable()
export class ProjectsService {
  private readonly logger = new Logger(ProjectsService.name);

  constructor(private prisma: PrismaService) {}

  async findAll(params: ListProjectsQueryDto) {
    const {
      status,
      assetType,
      jurisdiction,
      search,
      page = 1,
      limit = 20,
      sortBy = 'createdAt',
      order = 'desc',
    } = params;

    const where: Prisma.ProjectWhereInput = {
      ...(status && { status: status as never }),
      ...(assetType && { assetType: assetType as never }),
      ...(jurisdiction && { jurisdiction }),
      ...(search && {
        OR: [
          { name: { contains: search, mode: 'insensitive' as const } },
          { description: { contains: search, mode: 'insensitive' as const } },
        ],
      }),
    };

    const [data, total] = await Promise.all([
      this.prisma.project.findMany({
        where,
        orderBy: { [sortBy]: order },
        skip: (page - 1) * limit,
        take: limit,
        include: {
          owner: { select: { id: true, firstName: true, lastName: true } },
        },
      }),
      this.prisma.project.count({ where }),
    ]);

    return {
      data,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
        hasNext: page * limit < total,
        hasPrev: page > 1,
      },
    };
  }

  async findBySlug(slug: string) {
    const project = await this.prisma.project.findUnique({
      where: { slug },
      include: {
        owner: { select: { id: true, firstName: true, lastName: true } },
        documents: { where: { isPublic: true } },
        token: true,
        updates: { orderBy: { createdAt: 'desc' }, take: 10 },
      },
    });
    if (!project) throw new NotFoundException('Proyecto no encontrado');
    return project;
  }

  async findById(id: string) {
    const project = await this.prisma.project.findUnique({
      where: { id },
      include: {
        owner: { select: { id: true, firstName: true, lastName: true } },
        documents: true,
        token: true,
        updates: { orderBy: { createdAt: 'desc' }, take: 10 },
      },
    });
    if (!project) throw new NotFoundException('Proyecto no encontrado');
    return project;
  }

  async create(ownerId: string, data: CreateProjectDto) {
    const slug = data.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    this.logger.log(`Creating project: ${data.name} by owner ${ownerId}`);

    return this.prisma.project.create({
      data: {
        ...data,
        ownerId,
        slug,
        status: 'DRAFT',
      } as Prisma.ProjectCreateInput,
    });
  }

  async update(id: string, ownerId: string, data: UpdateProjectDto) {
    const project = await this.prisma.project.findUnique({ where: { id } });
    if (!project) throw new NotFoundException('Proyecto no encontrado');
    if (project.ownerId !== ownerId) throw new ForbiddenException('No autorizado');
    if (!['DRAFT', 'UNDER_REVIEW'].includes(project.status)) {
      throw new ForbiddenException('No se puede editar un proyecto en este estado');
    }

    return this.prisma.project.update({ where: { id }, data: data as Prisma.ProjectUpdateInput });
  }

  async submitForReview(id: string, ownerId: string) {
    const project = await this.prisma.project.findUnique({ where: { id } });
    if (!project) throw new NotFoundException('Proyecto no encontrado');
    if (project.ownerId !== ownerId) throw new ForbiddenException('No autorizado');
    if (project.status !== 'DRAFT') {
      throw new ForbiddenException('Solo borradores pueden enviarse a revision');
    }

    this.logger.log(`Project ${project.name} (${id}) submitted for review`);

    return this.prisma.project.update({
      where: { id },
      data: { status: 'UNDER_REVIEW' },
    });
  }

  async approve(id: string) {
    const project = await this.prisma.project.findUnique({ where: { id } });
    if (!project) throw new NotFoundException('Proyecto no encontrado');
    if (project.status !== 'UNDER_REVIEW') {
      throw new ForbiddenException('Solo proyectos en revision pueden aprobarse');
    }

    this.logger.log(`Project ${project.name} (${id}) approved`);

    return this.prisma.project.update({
      where: { id },
      data: { status: 'APPROVED' },
    });
  }

  async activate(id: string) {
    const project = await this.prisma.project.findUnique({ where: { id } });
    if (!project) throw new NotFoundException('Proyecto no encontrado');
    if (project.status !== 'APPROVED') {
      throw new ForbiddenException('Solo proyectos aprobados pueden activarse');
    }

    return this.prisma.project.update({
      where: { id },
      data: { status: 'ACTIVE', launchDate: new Date() },
    });
  }
}
