import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateBansosDto } from './dto/create-bansos.dto';

@Injectable()
export class BansosService {
  constructor(private readonly prisma: PrismaService) {}

  async createPenerima(dto: CreateBansosDto) {
    return this.prisma.bansosWarga.create({
      data: {
        wargaId: dto.wargaId,
        jenisBansos: dto.jenisBansos,
        tahun: dto.tahun,
        keterangan: dto.keterangan,
      },
    });
  }

  async getAllBansos() {
    return this.prisma.bansosWarga.findMany({
      include: { warga: { select: { namaLengkap: true, nik: true, nomorRumah: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }
}