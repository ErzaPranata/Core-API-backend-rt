import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreatePengumumanDto {
  @ApiProperty({ example: 'Kerja Bakti Masal Hari Minggu' })
  @IsString()
  @IsNotEmpty({ message: 'Judul pengumuman wajib diisi' })
  judul!: string;

  @ApiProperty({ example: 'Diberitahukan kepada seluruh warga RT 01 untuk berkumpul di Pos Ronda jam 07.00 WIB.' })
  @IsString()
  @IsNotEmpty({ message: 'Isi pengumuman wajib diisi' })
  isi!: string;

  @ApiPropertyOptional({ example: 'Kegiatan' })
  @IsString()
  @IsOptional()
  kategori?: string;

  @ApiPropertyOptional({ example: true, description: 'Sematkan di paling atas' })
  @IsBoolean()
  @IsOptional()
  isPinned?: boolean;
}