import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateKasDto } from './dto/create-kas.dto';

@Injectable()
export class KasService {
  constructor(private readonly prisma: PrismaService) {}

  // Catat Pemasukan / Pengeluaran Kas Baru (Khusus Bendahara / RT)
  async createTransaksi(dto: CreateKasDto) {
    return this.prisma.kasRT.create({
      data: {
        jenis: dto.jenis,
        kategori: dto.kategori,
        jumlah: dto.jumlah,
        keterangan: dto.keterangan,
        rekening: dto.rekening || 'TUNAI',
      },
    });
  }

  // Ambil Rekap Kas & Saldo per Rekening
  async getRekapKas() {
    const transaksi = await this.prisma.kasRT.findMany({
      orderBy: { createdAt: 'desc' },
    });

    const totalPemasukan = transaksi
      .filter((t) => t.jenis === 'PEMASUKAN')
      .reduce((sum, t) => sum + t.jumlah, 0);

    const totalPengeluaran = transaksi
      .filter((t) => t.jenis === 'PENGELUARAN')
      .reduce((sum, t) => sum + t.jumlah, 0);

    const saldoSaatIni = totalPemasukan - totalPengeluaran;

    // Hitung Saldo per Rekening
    const saldoRekening: Record<string, number> = {};
    transaksi.forEach((t) => {
      const rek = t.rekening || 'TUNAI';
      if (!saldoRekening[rek]) saldoRekening[rek] = 0;

      if (t.jenis === 'PEMASUKAN') {
        saldoRekening[rek] += t.jumlah;
      } else {
        saldoRekening[rek] -= t.jumlah;
      }
    });

    return {
      totalPemasukan,
      totalPengeluaran,
      saldoSaatIni,
      saldoPerRekening: saldoRekening,
      riwayatTransaksi: transaksi,
    };
  }
}