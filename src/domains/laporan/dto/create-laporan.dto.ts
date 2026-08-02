import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateLaporanDto {
  @ApiProperty({ example: 'Lampu Jalan Blok B Mati' })
  @IsString()
  @IsNotEmpty({ message: 'Judul laporan wajib diisi' })
  judul!: string;

  @ApiProperty({ example: 'Lampu jalan dekat rumah no B-12 padam sejak semalam' })
  @IsString()
  @IsNotEmpty({ message: 'Deskripsi laporan wajib diisi' })
  deskripsi!: string;

  @ApiProperty({ example: 'Infrastruktur' })
  @IsString()
  @IsNotEmpty({ message: 'Kategori laporan wajib diisi' })
  kategori!: string;

  @ApiPropertyOptional({ example: 'https://example.com/foto-lampu.jpg' })
  @IsString()
  @IsOptional()
  fotoUrl?: string;
}