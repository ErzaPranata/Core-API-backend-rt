import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateTamuDto } from './dto/create-tamu.dto';

@Injectable()
export class TamuService {
  constructor(private readonly prisma: PrismaService) {}

  // Satpam mencatat tamu masuk
  async logTamuMasuk(dto: CreateTamuDto) {
    const warga = await this.prisma.warga.findUnique({ where: { id: dto.wargaId } });
    if (!warga) {
      throw new NotFoundException('Data warga tujuan tidak ditemukan');
    }

    return this.prisma.bukuTamu.create({
      data: {
        wargaId: dto.wargaId,
        namaTamu: dto.namaTamu,
        keperluan: dto.keperluan,
        nomorKTP: dto.nomorKTP,
      },
    });
  }

  // Satpam mencatat tamu keluar
  async logTamuKeluar(id: string) {
    const tamu = await this.prisma.bukuTamu.findUnique({ where: { id } });
    if (!tamu) {
      throw new NotFoundException('Data tamu tidak ditemukan');
    }

    if (tamu.status === 'KELUAR') {
      throw new BadRequestException('Tamu ini sudah dicatat keluar sebelumnya');
    }

    return this.prisma.bukuTamu.update({
      where: { id },
      data: {
        status: 'KELUAR',
        jamKeluar: new Date(),
      },
    });
  }

  // Ambil riwayat tamu yang mengunjungi rumah warga yang sedang login
  async getMyGuestLogs(userId: string) {
    const warga = await this.prisma.warga.findUnique({ where: { userId } });
    if (!warga) {
      throw new NotFoundException('Data warga tidak ditemukan');
    }

    return this.prisma.bukuTamu.findMany({
      where: { wargaId: warga.id },
      orderBy: { createdAt: 'desc' },
    });
  }

  // Ambil semua log tamu (Khusus Satpam & Ketua RT)
  async getAllGuestLogs() {
    return this.prisma.bukuTamu.findMany({
      include: {
        warga: {
          select: { namaLengkap: true, nomorRumah: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }
}