import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString, Max, Min } from 'class-validator';

export class CreateIuranDto {
  @ApiProperty({ example: '774c147c-0c25-423c-9f3d-9ofd67eafe2c', description: 'ID Warga' })
  @IsString()
  @IsNotEmpty()
  wargaId!: string;

  @ApiProperty({ example: 8, description: 'Bulan (1-12)' })
  @IsNumber()
  @Min(1)
  @Max(12)
  bulan!: number;

  @ApiProperty({ example: 2026, description: 'Tahun' })
  @IsNumber()
  tahun!: number;

  @ApiProperty({ example: 50000, description: 'Nominal Iuran' })
  @IsNumber()
  @Min(1000)
  jumlah!: number;
}