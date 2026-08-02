import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';
import { Role } from '@prisma/client';

export class RegisterDto {
  @ApiProperty({ example: 'warga@gmail.com' })
  @IsEmail({}, { message: 'Format email tidak valid' })
  email!: string;

  @ApiProperty({ example: 'password123' })
  @IsString()
  @MinLength(6, { message: 'Password minimal 6 karakter' })
  password!: string;

  @ApiProperty({ example: '3201123456789001' })
  @IsString()
  @IsNotEmpty({ message: 'NIK wajib diisi' })
  nik!: string;

  @ApiProperty({ example: 'Budi Santoso' })
  @IsString()
  @IsNotEmpty({ message: 'Nama lengkap wajib diisi' })
  namaLengkap!: string;

  @ApiProperty({ example: '081234567890' })
  @IsString()
  @IsNotEmpty({ message: 'Nomor HP wajib diisi' })
  noHp!: string;

  @ApiProperty({ example: 'B-12' })
  @IsString()
  @IsNotEmpty({ message: 'Nomor rumah wajib diisi' })
  nomorRumah!: string;

  @ApiProperty({ enum: Role, default: Role.WARGA, required: false })
  @IsEnum(Role)
  @IsOptional()
  role?: Role;
}