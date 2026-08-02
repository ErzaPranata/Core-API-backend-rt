import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { UpdateWargaDto } from './dto/update-warga.dto';

@Injectable()
export class WargaService {
  constructor(private readonly prisma: PrismaService) {}

  // Ambil profil warga yang sedang login
  async getMyProfile(userId: string) {
    const warga = await this.prisma.warga.findUnique({
      where: { userId },
      include: {
        user: {
          select: { id: true, email: true, role: true, createdAt: true },
        },
      },
    });

    if (!warga) {
      throw new NotFoundException('Data warga tidak ditemukan');
    }

    return warga;
  }

  // Ambil seluruh daftar warga (untuk Pengurus/RT)
  async getAllWarga() {
    return this.prisma.warga.findMany({
      include: {
        user: {
          select: { email: true, role: true },
        },
      },
    });
  }

  // Update data profil warga
  async updateMyProfile(userId: string, dto: UpdateWargaDto) {
    const warga = await this.prisma.warga.findUnique({ where: { userId } });

    if (!warga) {
      throw new NotFoundException('Data warga tidak ditemukan');
    }

    return this.prisma.warga.update({
      where: { userId },
      data: dto,
    });
  }
}