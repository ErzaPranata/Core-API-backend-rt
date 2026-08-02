import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class DashboardService {
  constructor(private readonly prisma: PrismaService) {}

  // Summary Pengurus
  async getSummary() {
    const now = new Date();
    const currentMonth = now.getMonth() + 1;
    const currentYear = now.getFullYear();

    const totalWarga = await this.prisma.warga.count();
    const totalIuranLunasBulanIni = await this.prisma.iuran.aggregate({
      _sum: { jumlah: true },
      where: { bulan: currentMonth, tahun: currentYear, isLunas: true },
    });

    const totalIuranPendingBulanIni = await this.prisma.iuran.count({
      where: { bulan: currentMonth, tahun: currentYear, isLunas: false },
    });

    const totalSuratPending = await this.prisma.suratPengantar.count({
      where: { status: 'PENDING' },
    });

    const totalLaporanAktif = await this.prisma.laporan.count({
      where: { status: { in: ['PENDING', 'IN_PROGRESS'] } },
    });

    const totalTamuAktif = await this.prisma.bukuTamu.count({
      where: { status: 'MASUK' },
    });

    return {
      warga: { total: totalWarga },
      iuran: {
        bulanIni: currentMonth,
        tahunIni: currentYear,
        totalTerkumpul: totalIuranLunasBulanIni._sum.jumlah || 0,
        jumlahBelumBayar: totalIuranPendingBulanIni,
      },
      surat: { butuhApproval: totalSuratPending },
      laporan: { perluPenanganan: totalLaporanAktif },
      keamanan: { tamuDiLingkungan: totalTamuAktif },
    };
  }

  // Personalized Dashboard User (Warga) yang sedang login
  async getMyDashboardSummary(userId: string) {
    const warga = await this.prisma.warga.findUnique({
      where: { userId },
      include: {
        tabungan: true,
        iuran: { where: { isLunas: false } },
        suratPengantar: { where: { status: 'PENDING' } },
        laporan: { where: { status: { in: ['PENDING', 'IN_PROGRESS'] } } },
        pinjaman: { where: { status: 'APPROVED' } },
      },
    });

    if (!warga) throw new NotFoundException('Data Warga tidak ditemukan');

    return {
      profil: {
        namaLengkap: warga.namaLengkap,
        nomorRumah: warga.nomorRumah,
        nik: warga.nik,
      },
      ringkasan: {
        saldoTabungan: warga.tabungan?.saldo || 0,
        tagihanIuranPendingCount: warga.iuran.length,
        suratPengantarPendingCount: warga.suratPengantar.length,
        laporanAktifCount: warga.laporan.length,
        sisaPinjamanAktif: warga.pinjaman.reduce((sum, p) => sum + p.sisaPinjaman, 0),
      },
    };
  }
}