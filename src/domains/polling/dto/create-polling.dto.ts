import { ApiProperty } from '@nestjs/swagger';
import { ArrayMinSize, IsArray, IsNotEmpty, IsString } from 'class-validator';

export class CreatePollingDto {
  @ApiProperty({ example: 'Pengadaan Karpet Masjid RT' })
  @IsString()
  @IsNotEmpty()
  judul!: string;

  @ApiProperty({ example: 'Ada wacana pembelian karpet baru, apakah warga setuju?' })
  @IsString()
  @IsNotEmpty()
  deskripsi!: string;

  @ApiProperty({ example: ['Setuju', 'Tidak Setuju', 'Golput'], type: [String] })
  @IsArray()
  @ArrayMinSize(2, { message: 'Pilihan opsi polling minimal 2' })
  pilihan!: string[];
}