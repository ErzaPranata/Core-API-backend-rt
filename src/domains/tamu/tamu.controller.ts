import { Body, Controller, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { TamuService } from './tamu.service';
import { CreateTamuDto } from './dto/create-tamu.dto';
import { JwtAuthGuard } from '../../shared/guards/jwt-auth.guard';
import { RolesGuard } from '../../shared/guards/roles.guard';
import { Roles } from '../../shared/decorators/roles.decorator';
import { CurrentUser } from '../../shared/decorators/current-user.decorator';

@ApiTags('Pos Keamanan & Buku Tamu')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('tamu')
export class TamuController {
  constructor(private readonly tamuService: TamuService) {}

  @Post()
  @Roles(Role.SATPAM, Role.KETUA_RT) // Khusus Satpam & Ketua RT
  @ApiOperation({ summary: 'Satpam mencatat tamu / kunjungan baru' })
  async logTamuMasuk(@Body() dto: CreateTamuDto) {
    return this.tamuService.logTamuMasuk(dto);
  }

  @Patch(':id/keluar')
  @Roles(Role.SATPAM, Role.KETUA_RT) // Khusus Satpam & Ketua RT
  @ApiOperation({ summary: 'Satpam mencatat tamu keluar pos' })
  async logTamuKeluar(@Param('id') id: string) {
    return this.tamuService.logTamuKeluar(id);
  }

  @Get('me')
  @ApiOperation({ summary: 'Warga melihat riwayat tamu yang berkunjung ke rumahnya' })
  async getMyGuestLogs(@CurrentUser('id') userId: string) {
    return this.tamuService.getMyGuestLogs(userId);
  }

  @Get()
  @Roles(Role.SATPAM, Role.KETUA_RT) // Khusus Satpam & Ketua RT
  @ApiOperation({ summary: 'Melihat seluruh log aktivitas tamu (Khusus Satpam & RT)' })
  async getAllGuestLogs() {
    return this.tamuService.getAllGuestLogs();
  }
}