import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateTamuDto {
  @ApiProperty({ example: '774c147c-0c25-423c-9f3d-9ofd67eafe2c', description: 'ID Warga yang dikunjungi' })
  @IsString()
  @IsNotEmpty({ message: 'ID Warga wajib diisi' })
  wargaId!: string;

  @ApiProperty({ example: 'Ahmad Supri (Kurir JNE)' })
  @IsString()
  @IsNotEmpty({ message: 'Nama tamu wajib diisi' })
  namaTamu!: string;

  @ApiProperty({ example: 'Pengiriman Paket' })
  @IsString()
  @IsNotEmpty({ message: 'Keperluan wajib diisi' })
  keperluan!: string;

  @ApiPropertyOptional({ example: '3201112233440001' })
  @IsString()
  @IsOptional()
  nomorKTP?: string;
}