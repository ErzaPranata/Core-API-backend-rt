import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { ArisanService } from './arisan.service';
import { CreateArisanDto } from './dto/create-arisan.dto';
import { JwtAuthGuard } from '../../shared/guards/jwt-auth.guard';
import { RolesGuard } from '../../shared/guards/roles.guard';
import { Roles } from '../../shared/decorators/roles.decorator';

@ApiTags('Manajemen Arisan RT')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('arisan')
export class ArisanController {
  constructor(private readonly arisanService: ArisanService) {}

  @Post()
  @Roles(Role.KETUA_RT, Role.BENDAHARA)
  @ApiOperation({ summary: 'Buat Kelompok Arisan Baru' })
  async createArisan(@Body() dto: CreateArisanDto) {
    return this.arisanService.createArisan(dto);
  }

  @Post(':id/peserta/:wargaId')
  @Roles(Role.KETUA_RT, Role.BENDAHARA)
  @ApiOperation({ summary: 'Tambah Peserta Arisan' })
  async tambahPeserta(@Param('id') arisanId: string, @Param('wargaId') wargaId: string) {
    return this.arisanService.tambahPeserta(arisanId, wargaId);
  }

  @Post(':id/kocok')
  @Roles(Role.KETUA_RT, Role.BENDAHARA)
  @ApiOperation({ summary: 'Kocok & Tentukan Pemenang Arisan' })
  async kocokPemenang(@Param('id') arisanId: string) {
    return this.arisanService.kocokPemenang(arisanId);
  }

  @Get()
  @ApiOperation({ summary: 'Lihat Daftar & Peserta Arisan RT' })
  async getAllArisan() {
    return this.arisanService.getAllArisan();
  }
}