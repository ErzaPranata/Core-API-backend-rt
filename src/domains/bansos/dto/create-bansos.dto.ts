import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateBansosDto {
  @ApiProperty({ example: 'warga-uuid-here', description: 'ID Warga penerima bansos' })
  @IsString()
  @IsNotEmpty()
  wargaId!: string;

  @ApiProperty({ example: 'Sembako Bulanan', description: 'Contoh: BLT, Sembako, Beras' })
  @IsString()
  @IsNotEmpty()
  jenisBansos!: string;

  @ApiProperty({ example: 2026 })
  @IsNumber()
  tahun!: number;

  @ApiPropertyOptional({ example: 'Penerima Program Bansos Kemensos' })
  @IsString()
  @IsOptional()
  keterangan?: string;
}