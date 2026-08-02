import { ApiProperty } from '@nestjs/swagger';
import { JenisTransaksiKas } from '@prisma/client';
import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class CreateKasDto {
  @ApiProperty({ enum: JenisTransaksiKas, example: JenisTransaksiKas.PEMASUKAN })
  @IsEnum(JenisTransaksiKas)
  jenis!: JenisTransaksiKas;

  @ApiProperty({ example: 'Sumbangan' })
  @IsString()
  @IsNotEmpty()
  kategori!: string;

  @ApiProperty({ example: 150000 })
  @IsNumber()
  @Min(1000)
  jumlah!: number;

  @ApiProperty({ example: 'Sumbangan acara warga dari Pak Bambang' })
  @IsString()
  @IsNotEmpty()
  keterangan!: string;

  @ApiProperty({ example: 'TUNAI', description: 'Pilihan: TUNAI, BRI, BCA, MANDIRI, DANA' })
  @IsString()
  @IsOptional()
  rekening?: string;
}