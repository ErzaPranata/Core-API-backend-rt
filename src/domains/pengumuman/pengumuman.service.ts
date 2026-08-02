import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreatePengumumanDto } from './dto/create-pengumuman.dto';

@Injectable()
export class PengumumanService {
  constructor(private readonly prisma: PrismaService) {}

  // Buat pengumuman baru (Khusus Pengurus RT)
  async createPengumuman(dto: CreatePengumumanDto) {
    return this.prisma.pengumuman.create({
      data: {
        judul: dto.judul,
        isi: dto.isi,
        kategori: dto.kategori || 'Umum',
        isPinned: dto.isPinned || false,
      },
    });
  }

  // Ambil semua pengumuman (Urutkan: isPinned paling atas, lalu terbaru)
  async getAllPengumuman() {
    return this.prisma.pengumuman.findMany({
      orderBy: [
        { isPinned: 'desc' },
        { createdAt: 'desc' },
      ],
    });
  }

  // Hapus pengumuman berdasarkan ID (Khusus Ketua RT)
  async deletePengumuman(id: string) {
    const pengumuman = await this.prisma.pengumuman.findUnique({ where: { id } });
    if (!pengumuman) {
      throw new NotFoundException('Pengumuman tidak ditemukan');
    }

    await this.prisma.pengumuman.delete({ where: { id } });
    return { message: 'Pengumuman berhasil dihapus' };
  }
}