import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateArisanDto } from './dto/create-arisan.dto';

@Injectable()
export class ArisanService {
  constructor(private readonly prisma: PrismaService) {}

  async createArisan(dto: CreateArisanDto) {
    return this.prisma.arisanRT.create({
      data: {
        namaArisan: dto.namaArisan,
        nominalIuran: dto.nominalIuran,
        periode: dto.periode,
      },
    });
  }

  async tambahPeserta(arisanId: string, wargaId: string) {
    return this.prisma.pesertaArisan.create({
      data: { arisanId, wargaId },
    });
  }

  async kocokPemenang(arisanId: string) {
    const belumMenang = await this.prisma.pesertaArisan.findMany({
      where: { arisanId, isPemenang: false },
    });

    if (belumMenang.length === 0) {
      throw new NotFoundException('Seluruh peserta arisan sudah pernah menang!');
    }

    const randomIndex = Math.floor(Math.random() * belumMenang.length);
    const pemenang = belumMenang[randomIndex];

    return this.prisma.pesertaArisan.update({
      where: { id: pemenang.id },
      data: { isPemenang: true, tglMenang: new Date() },
      include: { warga: true, arisan: true },
    });
  }

  async getAllArisan() {
    return this.prisma.arisanRT.findMany({
      include: {
        peserta: {
          include: { warga: { select: { namaLengkap: true, nomorRumah: true } } },
        },
      },
    });
  }
}