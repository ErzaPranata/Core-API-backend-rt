import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { KegiatanService } from './kegiatan.service';
import { CreateKegiatanDto } from './dto/create-kegiatan.dto';
import { JwtAuthGuard } from '../../shared/guards/jwt-auth.guard';
import { RolesGuard } from '../../shared/guards/roles.guard';
import { Roles } from '../../shared/decorators/roles.decorator';

@ApiTags('Kegiatan & Kalender RT')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('kegiatan')
export class KegiatanController {
  constructor(private readonly kegiatanService: KegiatanService) {}

  @Post()
  @Roles(Role.KETUA_RT)
  @ApiOperation({ summary: 'Buat Agenda Kegiatan RT Baru' })
  async createKegiatan(@Body() dto: CreateKegiatanDto) {
    return this.kegiatanService.createKegiatan(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Lihat Kalender & Jadwal Kegiatan RT' })
  async getAllKegiatan() {
    return this.kegiatanService.getAllKegiatan();
  }
}