import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { TransaksiTabunganDto } from './dto/transaksi-tabungan.dto';

@Injectable()
export class TabunganService {
  constructor(private readonly prisma: PrismaService) {}

  async transaksi(dto: TransaksiTabunganDto) {
    let tabungan = await this.prisma.tabunganWarga.findUnique({
      where: { wargaId: dto.wargaId },
    });

    if (!tabungan) {
      tabungan = await this.prisma.tabunganWarga.create({
        data: { wargaId: dto.wargaId, saldo: 0 },
      });
    }

    if (dto.jenis === 'TARIK' && tabungan.saldo < dto.jumlah) {
      throw new BadRequestException('Saldo tabungan tidak mencukupi');
    }

    const newSaldo =
      dto.jenis === 'SETOR'
        ? tabungan.saldo + dto.jumlah
        : tabungan.saldo - dto.jumlah;

    return this.prisma.$transaction(async (tx) => {
      await tx.tabunganWarga.update({
        where: { id: tabungan.id },
        data: { saldo: newSaldo },
      });

      return tx.transaksiTabungan.create({
        data: {
          tabunganId: tabungan.id,
          jenis: dto.jenis,
          jumlah: dto.jumlah,
          keterangan: dto.keterangan,
        },
      });
    });
  }

  async getAllTabungan() {
    return this.prisma.tabunganWarga.findMany({
      include: {
        warga: { select: { namaLengkap: true, nomorRumah: true, noHp: true } },
        transaksi: { orderBy: { createdAt: 'desc' } },
      },
    });
  }

  async getMyTabungan(userId: string) {
    const warga = await this.prisma.warga.findUnique({ where: { userId } });
    if (!warga) throw new NotFoundException('Warga tidak ditemukan');

    return this.prisma.tabunganWarga.findUnique({
      where: { wargaId: warga.id },
      include: { transaksi: { orderBy: { createdAt: 'desc' } } },
    });
  }
}