import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateSuratDto } from './dto/create-surat.dto';
import { UpdateStatusSuratDto } from './dto/update-status-surat.dto';

@Injectable()
export class SuratService {
  constructor(private readonly prisma: PrismaService) {}

  // Warga membuat pengajuan surat
  async createSurat(userId: string, dto: CreateSuratDto) {
    const warga = await this.prisma.warga.findUnique({ where: { userId } });
    if (!warga) {
      throw new NotFoundException('Data warga tidak ditemukan');
    }

    return this.prisma.suratPengantar.create({
      data: {
        wargaId: warga.id,
        jenisSurat: dto.jenisSurat,
        keperluan: dto.keperluan,
      },
    });
  }

  // Ambil riwayat pengajuan surat milik warga yang sedang login
  async getMySurat(userId: string) {
    const warga = await this.prisma.warga.findUnique({ where: { userId } });
    if (!warga) {
      throw new NotFoundException('Data warga tidak ditemukan');
    }

    return this.prisma.suratPengantar.findMany({
      where: { wargaId: warga.id },
      orderBy: { createdAt: 'desc' },
    });
  }

  // Ambil semua pengajuan surat (Khusus Ketua RT / Sekretaris)
  async getAllSurat() {
    return this.prisma.suratPengantar.findMany({
      include: {
        warga: {
          select: { namaLengkap: true, nomorRumah: true, noHp: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  // Approve / Reject pengajuan surat (Khusus Ketua RT / Sekretaris)
  async updateStatus(id: string, dto: UpdateStatusSuratDto) {
    const surat = await this.prisma.suratPengantar.findUnique({ where: { id } });
    if (!surat) {
      throw new NotFoundException('Pengajuan surat tidak ditemukan');
    }

    return this.prisma.suratPengantar.update({
      where: { id },
      data: {
        status: dto.status,
        catatan: dto.catatan,
      },
    });
  }
}