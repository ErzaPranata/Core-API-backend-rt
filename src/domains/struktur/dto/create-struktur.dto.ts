import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateStrukturDto {
  @ApiProperty({ example: 'Seksi Pemuda & Olahraga' })
  @IsString()
  @IsNotEmpty({ message: 'Jabatan wajib diisi' })
  jabatan!: string;

  @ApiProperty({ example: 'Rian Kurniawan' })
  @IsString()
  @IsNotEmpty({ message: 'Nama pengurus wajib diisi' })
  nama!: string;

  @ApiPropertyOptional({ example: 'https://example.com/foto-rian.jpg' })
  @IsString()
  @IsOptional()
  fotoUrl?: string;

  @ApiPropertyOptional({ example: '081234567890' })
  @IsString()
  @IsOptional()
  noHp?: string;
}