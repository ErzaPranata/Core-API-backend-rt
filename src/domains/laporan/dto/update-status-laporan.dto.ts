import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { StatusLaporan } from '@prisma/client';
import { IsEnum, IsOptional, IsString } from 'class-validator';

export class UpdateStatusLaporanDto {
  @ApiProperty({ enum: StatusLaporan, example: StatusLaporan.IN_PROGRESS })
  @IsEnum(StatusLaporan)
  status!: StatusLaporan;

  @ApiPropertyOptional({ example: 'Laporan diterima, teknisi akan memperbaiki sore ini' })
  @IsString()
  @IsOptional()
  tanggapan?: string;
}