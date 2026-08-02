import { ApiProperty } from '@nestjs/swagger';
import { JenisTabungan } from '@prisma/client';
import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class TransaksiTabunganDto {
  @ApiProperty({ example: 'warga-uuid-here' })
  @IsString()
  @IsNotEmpty()
  wargaId!: string;

  @ApiProperty({ enum: JenisTabungan, example: JenisTabungan.SETOR })
  @IsEnum(JenisTabungan)
  jenis!: JenisTabungan;

  @ApiProperty({ example: 50000 })
  @IsNumber()
  @Min(1000)
  jumlah!: number;

  @ApiProperty({ example: 'Setoran tabungan bulanan' })
  @IsString()
  @IsOptional()
  keterangan?: string;
}