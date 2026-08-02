import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateStrukturDto } from './dto/create-struktur.dto';

@Injectable()
export class StrukturService {
  constructor(private readonly prisma: PrismaService) {}

  async createPengurus(dto: CreateStrukturDto) {
    return this.prisma.strukturOrganisasi.create({
      data: {
        jabatan: dto.jabatan,
        nama: dto.nama,
        fotoUrl: dto.fotoUrl,
        noHp: dto.noHp,
      },
    });
  }

  async getAllStruktur() {
    return this.prisma.strukturOrganisasi.findMany({ orderBy: { createdAt: 'asc' } });
  }
}