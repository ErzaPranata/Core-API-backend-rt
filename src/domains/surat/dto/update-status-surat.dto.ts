import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { StatusSurat } from '@prisma/client';
import { IsEnum, IsOptional, IsString } from 'class-validator';

export class UpdateStatusSuratDto {
  @ApiProperty({ enum: StatusSurat, example: StatusSurat.APPROVED })
  @IsEnum(StatusSurat)
  status!: StatusSurat;

  @ApiPropertyOptional({ example: 'Dokumen lengkap, silahkan ambil berkas di rumah RT' })
  @IsString()
  @IsOptional()
  catatan?: string;
}