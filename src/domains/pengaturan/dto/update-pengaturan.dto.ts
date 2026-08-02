import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class UpdatePengaturanDto {
  @ApiPropertyOptional({ example: 'RT 003' })
  @IsString()
  @IsOptional()
  namaRt?: string;

  @ApiPropertyOptional({ example: 'RW 003' })
  @IsString()
  @IsOptional()
  namaRw?: string;

  @ApiPropertyOptional({ example: 'Kebontemu' })
  @IsString()
  @IsOptional()
  kelurahan?: string;

  @ApiPropertyOptional({ example: 'Purwodadi' })
  @IsString()
  @IsOptional()
  kecamatan?: string;

  @ApiPropertyOptional({ example: 'Grobogan' })
  @IsString()
  @IsOptional()
  kota?: string;

  @ApiPropertyOptional({ example: 'Jawa Tengah' })
  @IsString()
  @IsOptional()
  provinsi?: string;

  @ApiPropertyOptional({ example: 'Pak Bambang' })
  @IsString()
  @IsOptional()
  ketuaRtNama?: string;
}