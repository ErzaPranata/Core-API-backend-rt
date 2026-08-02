import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { UpdatePengaturanDto } from './dto/update-pengaturan.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class PengaturanService {
  constructor(private readonly prisma: PrismaService) {}

  // Get Config RT (Single Row ID = 1)
  async getConfig() {
    let config = await this.prisma.pengaturanRT.findUnique({ where: { id: '1' } });
    if (!config) {
      config = await this.prisma.pengaturanRT.create({ data: { id: '1' } });
    }
    return config;
  }

  // Update Config RT
  async updateConfig(dto: UpdatePengaturanDto) {
    await this.getConfig(); // Ensure exists
    return this.prisma.pengaturanRT.update({
      where: { id: '1' },
      data: dto,
    });
  }

  // Nuclear Reset System (Hapus seluruh data operasional)
  async resetTotalSystem(userId: string, passwordConfirm: string, resetKeyword: string) {
    if (resetKeyword !== 'RESET TOTAL DATA') {
      throw new BadRequestException('Kalimat konfirmasi reset tidak sesuai!');
    }

    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new UnauthorizedException('User tidak ditemukan');

    const isValidPassword = await bcrypt.compare(passwordConfirm, user.password);
    if (!isValidPassword) {
      throw new UnauthorizedException('Password admin salah!');
    }

    // Eksekusi Hapus Data Operasional via Transaction
    return this.prisma.$transaction(async (tx) => {
      await tx.pollingVote.deleteMany();
      await tx.pollingOption.deleteMany();
      await tx.polling.deleteMany();
      await tx.peminjamanBarang.deleteMany();
      await tx.inventaris.deleteMany();
      await tx.kasRT.deleteMany();
      await tx.bukuTamu.deleteMany();
      await tx.laporan.deleteMany();
      await tx.suratPengantar.deleteMany();
      await tx.iuran.deleteMany();
      await tx.pengumuman.deleteMany();

      return { message: '🚀 RESET TOTAL SYSTEM BERHASIL! Seluruh data operasional telah dibersihkan.' };
    });
  }
}