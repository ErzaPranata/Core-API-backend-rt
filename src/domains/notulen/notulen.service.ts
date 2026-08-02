import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateNotulenDto } from './dto/create-notulen.dto';

@Injectable()
export class NotulenService {
  constructor(private readonly prisma: PrismaService) {}

  async createNotulen(dto: CreateNotulenDto) {
    return this.prisma.notulenRapat.create({
      data: {
        judul: dto.judul,
        moderator: dto.moderator,
        tempat: dto.tempat,
        isi: dto.isi,
        status: dto.status || 'DRAFT',
      },
    });
  }

  async getAllNotulen() {
    return this.prisma.notulenRapat.findMany({ orderBy: { createdAt: 'desc' } });
  }
}