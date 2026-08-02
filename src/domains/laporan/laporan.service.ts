import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateLaporanDto } from './dto/create-laporan.dto';
import { UpdateStatusLaporanDto } from './dto/update-status-laporan.dto';

@Injectable()
export class LaporanService {
  constructor(private readonly prisma: PrismaService) {}

  // Warga membuat laporan baru
  async createLaporan(userId: string, dto: CreateLaporanDto) {
    const warga = await this.prisma.warga.findUnique({ where: { userId } });
    if (!warga) {
      throw new NotFoundException('Data warga tidak ditemukan');
    }

    return this.prisma.laporan.create({
      data: {
        wargaId: warga.id,
        judul: dto.judul,
        deskripsi: dto.deskripsi,
        kategori: dto.kategori,
        fotoUrl: dto.fotoUrl,
      },
    });
  }

  // Warga melihat daftar laporan miliknya
  async getMyLaporan(userId: string) {
    const warga = await this.prisma.warga.findUnique({ where: { userId } });
    if (!warga) {
      throw new NotFoundException('Data warga tidak ditemukan');
    }

    return this.prisma.laporan.findMany({
      where: { wargaId: warga.id },
      orderBy: { createdAt: 'desc' },
    });
  }

  // Pengurus (RT/Satpam) melihat seluruh laporan warga
  async getAllLaporan() {
    return this.prisma.laporan.findMany({
      include: {
        warga: {
          select: { namaLengkap: true, nomorRumah: true, noHp: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  // Pengurus (RT/Satpam) meng-update status & memberi tanggapan
  async updateStatusLaporan(id: string, dto: UpdateStatusLaporanDto) {
    const laporan = await this.prisma.laporan.findUnique({ where: { id } });
    if (!laporan) {
      throw new NotFoundException('Laporan tidak ditemukan');
    }

    return this.prisma.laporan.update({
      where: { id },
      data: {
        status: dto.status,
        tanggapan: dto.tanggapan,
      },
    });
  }
}