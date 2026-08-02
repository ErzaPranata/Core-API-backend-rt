import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class CreateInventarisDto {
  @ApiProperty({ example: 'Tikar Gulung Panggung' })
  @IsString()
  @IsNotEmpty({ message: 'Nama barang wajib diisi' })
  namaBarang!: string;

  @ApiProperty({ example: 'Perlengkapan' })
  @IsString()
  @IsNotEmpty()
  kategori!: string;

  @ApiProperty({ example: 10 })
  @IsNumber()
  @Min(1)
  jumlah!: number;

  @ApiProperty({ example: 'Baik', description: 'Contoh: Baik / Perlu Perbaikan' })
  @IsString()
  @IsNotEmpty()
  kondisi!: string;

  @ApiPropertyOptional({ example: 'https://example.com/tikar.jpg' })
  @IsString()
  @IsOptional()
  fotoUrl?: string;
}