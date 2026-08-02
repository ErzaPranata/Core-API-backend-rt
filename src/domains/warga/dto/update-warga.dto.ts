import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class UpdateWargaDto {
  @ApiPropertyOptional({ example: 'Budi Santoso Updated' })
  @IsString()
  @IsOptional()
  namaLengkap?: string;

  @ApiPropertyOptional({ example: '089999999999' })
  @IsString()
  @IsOptional()
  noHp?: string;

  @ApiPropertyOptional({ example: 'B-14' })
  @IsString()
  @IsOptional()
  nomorRumah?: string;
}