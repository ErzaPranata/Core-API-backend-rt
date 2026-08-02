import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';

export class CreatePeminjamanDto {
  @ApiProperty({ example: 'uuid-inventaris-id' })
  @IsString()
  @IsNotEmpty()
  inventarisId!: string;

  @ApiProperty({ example: 'uuid-warga-id' })
  @IsString()
  @IsNotEmpty()
  wargaId!: string;

  @ApiProperty({ example: 2 })
  @IsNumber()
  @Min(1)
  jumlah!: number;

  @ApiProperty({ example: '2026-08-15T00:00:00.000Z' })
  @IsDateString()
  rencanaKembali!: string;
}