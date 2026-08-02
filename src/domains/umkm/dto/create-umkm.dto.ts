import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateUmkmDto {
  @ApiProperty({ example: 'Keripik Pedas Barokah' })
  @IsString()
  @IsNotEmpty({ message: 'Nama usaha wajib diisi' })
  namaUsaha!: string;

  @ApiProperty({ example: 'Kuliner' })
  @IsString()
  @IsNotEmpty({ message: 'Kategori wajib diisi' })
  kategori!: string;

  @ApiPropertyOptional({ example: 'Menjual keripik singkong aneka rasa' })
  @IsString()
  @IsOptional()
  deskripsi?: string;

  @ApiPropertyOptional({ example: '081234567890' })
  @IsString()
  @IsOptional()
  kontakWa?: string;
}