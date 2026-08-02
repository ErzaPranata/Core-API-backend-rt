import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateInventarisDto } from './dto/create-inventaris.dto';
import { CreatePeminjamanDto } from './dto/create-peminjaman.dto';

@Injectable()
export class InventarisService {
  constructor(private readonly prisma: PrismaService) {}

  // Tambah Barang Aset RT Baru
  async createInventaris(dto: CreateInventarisDto) {
    return this.prisma.inventaris.create({
      data: {
        namaBarang: dto.namaBarang,
        kategori: dto.kategori,
        jumlah: dto.jumlah,
        kondisi: dto.kondisi,
        fotoUrl: dto.fotoUrl,
      },
    });
  }

  // Ambil Semua Barang Inventaris
  async getAllInventaris() {
    return this.prisma.inventaris.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  // Catat Peminjaman Barang oleh Warga
  async pinjamBarang(dto: CreatePeminjamanDto) {
    const barang = await this.prisma.inventaris.findUnique({ where: { id: dto.inventarisId } });
    if (!barang) throw new NotFoundException('Barang inventaris tidak ditemukan');

    if (barang.jumlah < dto.jumlah) {
      throw new BadRequestException(`Stok barang tidak mencukupi (Tersedia: ${barang.jumlah})`);
    }

    // Kurangi stok barang & buat log peminjaman
    return this.prisma.$transaction(async (tx) => {
      await tx.inventaris.update({
        where: { id: dto.inventarisId },
        data: { jumlah: barang.jumlah - dto.jumlah },
      });

      return tx.peminjamanBarang.create({
        data: {
          inventarisId: dto.inventarisId,
          wargaId: dto.wargaId,
          jumlah: dto.jumlah,
          rencanaKembali: new Date(dto.rencanaKembali),
        },
      });
    });
  }

  // Kembalikan Barang
  async kembalikanBarang(peminjamanId: string) {
    const peminjaman = await this.prisma.peminjamanBarang.findUnique({
      where: { id: peminjamanId },
      include: { inventaris: true },
    });

    if (!peminjaman) throw new NotFoundException('Data peminjaman tidak ditemukan');
    if (peminjaman.status === 'DIKEMBALIKAN') {
      throw new BadRequestException('Barang ini sudah dikembalikan sebelumnya');
    }

    return this.prisma.$transaction(async (tx) => {
      await tx.inventaris.update({
        where: { id: peminjaman.inventarisId },
        data: { jumlah: peminjaman.inventaris.jumlah + peminjaman.jumlah },
      });

      return tx.peminjamanBarang.update({
        where: { id: peminjamanId },
        data: { status: 'DIKEMBALIKAN' },
      });
    });
  }

  // Ambil Riwayat Peminjaman Barang
  async getAllPeminjaman() {
    return this.prisma.peminjamanBarang.findMany({
      include: {
        inventaris: true,
        warga: { select: { namaLengkap: true, nomorRumah: true } },
      },
      orderBy: { tglPinjam: 'desc' },
    });
  }
}