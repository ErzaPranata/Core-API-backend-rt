import { Body, Controller, Delete, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { PengumumanService } from './pengumuman.service';
import { CreatePengumumanDto } from './dto/create-pengumuman.dto';
import { JwtAuthGuard } from '../../shared/guards/jwt-auth.guard';
import { RolesGuard } from '../../shared/guards/roles.guard';
import { Roles } from '../../shared/decorators/roles.decorator';

@ApiTags('Pengumuman & Information RT')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('pengumuman')
export class PengumumanController {
  constructor(private readonly pengumumanService: PengumumanService) {}

  @Post()
  @Roles(Role.KETUA_RT, Role.BENDAHARA) // Hanya Ketua RT & Bendahara
  @ApiOperation({ summary: 'Buat pengumuman baru (Khusus Ketua RT & Bendahara)' })
  async createPengumuman(@Body() dto: CreatePengumumanDto) {
    return this.pengumumanService.createPengumuman(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Melihat seluruh pengumuman RT (Bisa diakses seluruh user)' })
  async getAllPengumuman() {
    return this.pengumumanService.getAllPengumuman();
  }

  @Delete(':id')
  @Roles(Role.KETUA_RT) // Khusus Ketua RT
  @ApiOperation({ summary: 'Hapus pengumuman berdasarkan ID (Khusus Ketua RT)' })
  async deletePengumuman(@Param('id') id: string) {
    return this.pengumumanService.deletePengumuman(id);
  }
}