import { PipeTransform, Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class ParsePaginationPipe implements PipeTransform {
  transform(value: Record<string, unknown>) {
    const page = value.page ? Number(value.page) : 1;
    const limit = value.limit ? Number(value.limit) : 20;

    if (isNaN(page) || page < 1) {
      throw new BadRequestException('page debe ser un numero positivo');
    }
    if (isNaN(limit) || limit < 1 || limit > 100) {
      throw new BadRequestException('limit debe estar entre 1 y 100');
    }

    return { ...value, page, limit };
  }
}
