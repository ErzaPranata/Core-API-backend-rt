import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateKegiatanDto } from './dto/create-kegiatan.dto';

@Injectable()
export class KegiatanService {
  constructor(private readonly prisma: PrismaService) {}

  async createKegiatan(dto: CreateKegiatanDto) {
    return this.prisma.kegiatanRT.create({
      data: {
        judul: dto.judul,
        kategori: dto.kategori,
        tglKegiatan: new Date(dto.tglKegiatan),
        jamMulai: dto.jamMulai,
        jamSelesai: dto.jamSelesai,
        lokasi: dto.lokasi,
        deskripsi: dto.deskripsi,
      },
    });
  }

  async getAllKegiatan() {
    return this.prisma.kegiatanRT.findMany({ orderBy: { tglKegiatan: 'asc' } });
  }
}