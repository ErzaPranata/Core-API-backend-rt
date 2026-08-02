import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateSuratDto {
  @ApiProperty({ example: 'Pengantar Pembuatan KTP' })
  @IsString()
  @IsNotEmpty({ message: 'Jenis surat wajib diisi' })
  jenisSurat!: string;

  @ApiProperty({ example: 'Untuk perpanjangan KTP elektronik di kecamatan' })
  @IsString()
  @IsNotEmpty({ message: 'Keperluan wajib diisi' })
  keperluan!: string;
}