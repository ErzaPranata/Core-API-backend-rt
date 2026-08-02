import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateIuranDto } from './dto/create-iuran.dto';

@Injectable()
export class IuranService {
  constructor(private readonly prisma: PrismaService) {}

  // Buat tagihan iuran baru (Khusus Pengurus/Bendahara)
  async createTagihan(dto: CreateIuranDto) {
    const warga = await this.prisma.warga.findUnique({ where: { id: dto.wargaId } });
    if (!warga) {
      throw new NotFoundException('Warga tidak ditemukan');
    }

    // Cek apakah tagihan bulan & tahun tsb sudah dibuat
    const existing = await this.prisma.iuran.findFirst({
      where: {
        wargaId: dto.wargaId,
        bulan: dto.bulan,
        tahun: dto.tahun,
      },
    });

    if (existing) {
      throw new BadRequestException('Tagihan untuk bulan dan tahun ini sudah dibuat');
    }

    return this.prisma.iuran.create({
      data: {
        wargaId: dto.wargaId,
        bulan: dto.bulan,
        tahun: dto.tahun,
        jumlah: dto.jumlah,
      },
    });
  }

  // Ambil riwayat iuran milik warga yang sedang login
  async getMyIuran(userId: string) {
    const warga = await this.prisma.warga.findUnique({ where: { userId } });
    if (!warga) {
      throw new NotFoundException('Data warga tidak ditemukan');
    }

    return this.prisma.iuran.findMany({
      where: { wargaId: warga.id },
      orderBy: [{ tahun: 'desc' }, { bulan: 'desc' }],
    });
  }

  // Ambil semua iuran (Khusus Pengurus/Bendahara)
  async getAllIuran() {
    return this.prisma.iuran.findMany({
      include: {
        warga: {
          select: { namaLengkap: true, nomorRumah: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  // Bayar iuran
  async payIuran(iuranId: string, userId: string) {
    const warga = await this.prisma.warga.findUnique({ where: { userId } });
    const iuran = await this.prisma.iuran.findUnique({ where: { id: iuranId } });

    if (!iuran) {
      throw new NotFoundException('Tagihan iuran tidak ditemukan');
    }

    // Pastikan warga hanya bisa bayar iuran milik sendiri (kecuali role admin/bendahara)
    if (iuran.wargaId !== warga?.id) {
      throw new BadRequestException('Anda tidak berhak membayar tagihan ini');
    }

    if (iuran.isLunas) {
      throw new BadRequestException('Tagihan iuran ini sudah lunas');
    }

    return this.prisma.iuran.update({
      where: { id: iuranId },
      data: {
        isLunas: true,
        tanggalBayar: new Date(),
      },
    });
  }
}