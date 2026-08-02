import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreatePollingDto } from './dto/create-polling.dto';

@Injectable()
export class PollingService {
  constructor(private readonly prisma: PrismaService) {}

  // Buat Polling / Voting Baru (Khusus Ketua RT)
  async createPolling(dto: CreatePollingDto) {
    return this.prisma.polling.create({
      data: {
        judul: dto.judul,
        deskripsi: dto.deskripsi,
        pilihan: {
          create: dto.pilihan.map((teks) => ({ teks })),
        },
      },
      include: { pilihan: true },
    });
  }

  // Warga Memberikan Vote
  async vote(pollingId: string, optionId: string, userId: string) {
    const warga = await this.prisma.warga.findUnique({ where: { userId } });
    if (!warga) throw new NotFoundException('Data warga tidak ditemukan');

    const existingVote = await this.prisma.pollingVote.findUnique({
      where: {
        pollingId_wargaId: { pollingId, wargaId: warga.id },
      },
    });

    if (existingVote) {
      throw new BadRequestException('Anda sudah memberikan suara pada polling ini');
    }

    return this.prisma.pollingVote.create({
      data: {
        pollingId,
        optionId,
        wargaId: warga.id,
      },
    });
  }

  // Ambil Semua Polling Beserta Persentase Perhitungan Realtime
  async getAllPolling() {
    const pollings = await this.prisma.polling.findMany({
      include: {
        pilihan: {
          include: {
            _count: { select: { votes: true } },
          },
        },
        _count: { select: { votes: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    return pollings.map((p) => {
      const totalVote = p._count.votes;
      const pilihanDenganPersentase = p.pilihan.map((opt) => {
        const count = opt._count.votes;
        const percentage = totalVote > 0 ? Math.round((count / totalVote) * 100) : 0;
        return {
          id: opt.id,
          teks: opt.teks,
          totalVote: count,
          persentase: percentage,
        };
      });

      return {
        id: p.id,
        judul: p.judul,
        deskripsi: p.deskripsi,
        status: p.status,
        totalSuaraMasuk: totalVote,
        pilihan: pilihanDenganPersentase,
        createdAt: p.createdAt,
      };
    });
  }
}