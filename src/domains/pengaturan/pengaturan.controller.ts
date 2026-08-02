import { Body, Controller, Get, Post, Put, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiProperty, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { IsNotEmpty, IsString } from 'class-validator';
import { PengaturanService } from './pengaturan.service';
import { UpdatePengaturanDto } from './dto/update-pengaturan.dto';
import { JwtAuthGuard } from '../../shared/guards/jwt-auth.guard';
import { RolesGuard } from '../../shared/guards/roles.guard';
import { Roles } from '../../shared/decorators/roles.decorator';
import { CurrentUser } from '../../shared/decorators/current-user.decorator';

class ResetSystemDto {
  @ApiProperty({ example: 'password123' })
  @IsString()
  @IsNotEmpty()
  passwordConfirm!: string;

  @ApiProperty({ example: 'RESET TOTAL DATA' })
  @IsString()
  @IsNotEmpty()
  resetKeyword!: string;
}

@ApiTags('Pengaturan System & Config RT')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('pengaturan')
export class PengaturanController {
  constructor(private readonly pengaturanService: PengaturanService) {}

  @Get()
  @ApiOperation({ summary: 'Ambil profil identitas & Kop Surat RT' })
  async getConfig() {
    return this.pengaturanService.getConfig();
  }

  @Put()
  @Roles(Role.KETUA_RT)
  @ApiOperation({ summary: 'Update profil identitas RT (Khusus Ketua RT)' })
  async updateConfig(@Body() dto: UpdatePengaturanDto) {
    return this.pengaturanService.updateConfig(dto);
  }

  @Post('reset-total')
  @Roles(Role.KETUA_RT)
  @ApiOperation({ summary: 'Nuclear Reset - Membersihkan seluruh data operasional RT' })
  async resetTotalSystem(
    @CurrentUser('id') userId: string,
    @Body() dto: ResetSystemDto,
  ) {
    return this.pengaturanService.resetTotalSystem(
      userId,
      dto.passwordConfirm,
      dto.resetKeyword,
    );
  }
}