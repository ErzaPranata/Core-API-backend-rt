import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateNotulenDto {
  @ApiProperty({ example: 'Rapat Evaluasi Pos Ronda Malam' })
  @IsString()
  @IsNotEmpty({ message: 'Judul notulen wajib diisi' })
  judul!: string;

  @ApiProperty({ example: 'Pak Suharto (Sekretaris)' })
  @IsString()
  @IsNotEmpty()
  moderator!: string;

  @ApiProperty({ example: 'Balai Serbaguna RT 03' })
  @IsString()
  @IsNotEmpty()
  tempat!: string;

  @ApiProperty({ example: 'Hasil sepakat jadwal siskamling dimulai jam 22.00 WIB setiap malam.' })
  @IsString()
  @IsNotEmpty()
  isi!: string;

  @ApiPropertyOptional({ example: 'FINAL', description: 'Pilihan: DRAFT / FINAL' })
  @IsString()
  @IsOptional()
  status?: string;
}