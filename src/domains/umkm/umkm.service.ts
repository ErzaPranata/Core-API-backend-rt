import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateUmkmDto } from './dto/create-umkm.dto';

@Injectable()
export class UmkmService {
  constructor(private readonly prisma: PrismaService) {}

  async createUmkm(userId: string, dto: CreateUmkmDto) {
    const warga = await this.prisma.warga.findUnique({ where: { userId } });
    if (!warga) throw new NotFoundException('Data warga tidak ditemukan');

    return this.prisma.umkmWarga.create({
      data: {
        wargaId: warga.id,
        namaUsaha: dto.namaUsaha,
        kategori: dto.kategori,
        deskripsi: dto.deskripsi,
        kontakWa: dto.kontakWa,
      },
    });
  }

  async getAllUmkm() {
    return this.prisma.umkmWarga.findMany({
      include: { warga: { select: { namaLengkap: true, nomorRumah: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }
}