import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateKegiatanDto {
  @ApiProperty({ example: 'Kerja Bakti Bersihkan Selokan' })
  @IsString()
  @IsNotEmpty({ message: 'Judul kegiatan wajib diisi' })
  judul!: string;

  @ApiProperty({ example: 'Kerja Bakti', description: 'Contoh: Kerja Bakti, Rapat, Sosialisasi' })
  @IsString()
  @IsNotEmpty()
  kategori!: string;

  @ApiProperty({ example: '2026-08-15' })
  @IsDateString({}, { message: 'Format tanggal kegiatan harus YYYY-MM-DD' })
  tglKegiatan!: string;

  @ApiProperty({ example: '07:30' })
  @IsString()
  @IsNotEmpty()
  jamMulai!: string;

  @ApiPropertyOptional({ example: '11:00' })
  @IsString()
  @IsOptional()
  jamSelesai?: string;

  @ApiProperty({ example: 'Lapangan Bulutangkis RT 03' })
  @IsString()
  @IsNotEmpty()
  lokasi!: string;

  @ApiPropertyOptional({ example: 'Diharapkan membawa cangkul dan sapu lidi masing-masing' })
  @IsString()
  @IsOptional()
  deskripsi?: string;
}