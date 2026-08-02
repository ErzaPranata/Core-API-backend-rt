import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class CreatePinjamanDto {
  @ApiProperty({ example: 300000 })
  @IsNumber()
  @Min(10000, { message: 'Nominal pinjaman minimal Rp 10.000' })
  @IsNotEmpty()
  jumlah!: number;

  @ApiProperty({ example: 3 })
  @IsNumber()
  @Min(1, { message: 'Tenor minimal 1 bulan' })
  @IsNotEmpty()
  tenorBulan!: number;

  @ApiPropertyOptional({ example: 'Modal renovasi genteng' })
  @IsString()
  @IsOptional()
  keterangan?: string;
}