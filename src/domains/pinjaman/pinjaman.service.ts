import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreatePinjamanDto } from './dto/create-pinjaman.dto';

@Injectable()
export class PinjamanService {
  constructor(private readonly prisma: PrismaService) {}

  async ajukanPinjaman(userId: string, dto: CreatePinjamanDto) {
    const warga = await this.prisma.warga.findUnique({ where: { userId } });
    if (!warga) throw new NotFoundException('Warga tidak ditemukan');

    return this.prisma.pinjaman.create({
      data: {
        wargaId: warga.id,
        jumlah: dto.jumlah,
        tenorBulan: dto.tenorBulan,
        sisaPinjaman: dto.jumlah,
        keterangan: dto.keterangan,
      },
    });
  }

  async updateStatus(id: string, status: 'APPROVED' | 'REJECTED') {
    return this.prisma.pinjaman.update({
      where: { id },
      data: { status },
    });
  }

  async bayarAngsuran(pinjamanId: string, jumlah: number) {
    const pinjaman = await this.prisma.pinjaman.findUnique({ where: { id: pinjamanId } });
    if (!pinjaman) throw new NotFoundException('Pinjaman tidak ditemukan');

    const sisa = pinjaman.sisaPinjaman - jumlah;
    const isLunas = sisa <= 0;

    return this.prisma.$transaction(async (tx) => {
      await tx.pinjaman.update({
        where: { id: pinjamanId },
        data: {
          sisaPinjaman: Math.max(0, sisa),
          status: isLunas ? 'LUNAS' : pinjaman.status,
        },
      });

      return tx.angsuranPinjaman.create({
        data: { pinjamanId, jumlah },
      });
    });
  }

  async getAllPinjaman() {
    return this.prisma.pinjaman.findMany({
      include: {
        warga: { select: { namaLengkap: true, nomorRumah: true } },
        angsuran: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }
}