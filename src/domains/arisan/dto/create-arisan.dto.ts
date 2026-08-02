import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';

export class CreateArisanDto {
  @ApiProperty({ example: 'Arisan Ibu-Ibu PKK RT 03' })
  @IsString()
  @IsNotEmpty({ message: 'Nama arisan wajib diisi' })
  namaArisan!: string;

  @ApiProperty({ example: 50000 })
  @IsNumber()
  @Min(1000, { message: 'Nominal iuran minimal Rp 1.000' })
  nominalIuran!: number;

  @ApiProperty({ example: 'Bulanan', description: 'Pilihan: Mingguan / Bulanan' })
  @IsString()
  @IsNotEmpty()
  periode!: string;
}