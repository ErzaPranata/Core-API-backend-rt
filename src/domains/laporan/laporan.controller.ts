import { Body, Controller, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { LaporanService } from './laporan.service';
import { CreateLaporanDto } from './dto/create-laporan.dto';
import { UpdateStatusLaporanDto } from './dto/update-status-laporan.dto';
import { JwtAuthGuard } from '../../shared/guards/jwt-auth.guard';
import { RolesGuard } from '../../shared/guards/roles.guard';
import { Roles } from '../../shared/decorators/roles.decorator';
import { CurrentUser } from '../../shared/decorators/current-user.decorator';

@ApiTags('Laporan & Aduan Warga')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('laporan')
export class LaporanController {
  constructor(private readonly laporanService: LaporanService) {}

  @Post()
  @ApiOperation({ summary: 'Warga membuat laporan / aduan baru' })
  async createLaporan(
    @CurrentUser('id') userId: string,
    @Body() dto: CreateLaporanDto,
  ) {
    return this.laporanService.createLaporan(userId, dto);
  }

  @Get('me')
  @ApiOperation({ summary: 'Warga melihat riwayat laporan miliknya' })
  async getMyLaporan(@CurrentUser('id') userId: string) {
    return this.laporanService.getMyLaporan(userId);
  }

  @Get()
  @Roles(Role.KETUA_RT, Role.SATPAM) // Pengurus RT & Satpam bisa akses seluruh laporan
  @ApiOperation({ summary: 'Melihat seluruh laporan warga (Khusus Ketua RT & Satpam)' })
  async getAllLaporan() {
    return this.laporanService.getAllLaporan();
  }

  @Patch(':id/status')
  @Roles(Role.KETUA_RT, Role.SATPAM) // Pengurus RT & Satpam bisa update status laporan
  @ApiOperation({ summary: 'Update status & beri tanggapan laporan (Khusus Ketua RT & Satpam)' })
  async updateStatusLaporan(
    @Param('id') id: string,
    @Body() dto: UpdateStatusLaporanDto,
  ) {
    return this.laporanService.updateStatusLaporan(id, dto);
  }
}