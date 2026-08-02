import { Body, Controller, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { IuranService } from './iuran.service';
import { CreateIuranDto } from './dto/create-iuran.dto';
import { JwtAuthGuard } from '../../shared/guards/jwt-auth.guard';
import { RolesGuard } from '../../shared/guards/roles.guard';
import { Roles } from '../../shared/decorators/roles.decorator';
import { CurrentUser } from '../../shared/decorators/current-user.decorator';

@ApiTags('Iuran & Keuangan')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard, RolesGuard) // Menggunakan JWT & Roles Guard bersamaan
@Controller('iuran')
export class IuranController {
  constructor(private readonly iuranService: IuranService) {}

  @Post()
  @Roles(Role.BENDAHARA, Role.KETUA_RT) // Hanya Bendahara & Ketua RT
  @ApiOperation({ summary: 'Buat tagihan iuran baru (Khusus Bendahara / RT)' })
  async createTagihan(@Body() dto: CreateIuranDto) {
    return this.iuranService.createTagihan(dto);
  }

  @Get('me')
  @ApiOperation({ summary: 'Ambil daftar iuran milik warga yang sedang login' })
  async getMyIuran(@CurrentUser('id') userId: string) {
    return this.iuranService.getMyIuran(userId);
  }

  @Get()
  @Roles(Role.BENDAHARA, Role.KETUA_RT) // Hanya Bendahara & Ketua RT
  @ApiOperation({ summary: 'Ambil seluruh rekap iuran warga (Khusus Bendahara / RT)' })
  async getAllIuran() {
    return this.iuranService.getAllIuran();
  }

  @Patch(':id/pay')
  @ApiOperation({ summary: 'Bayar tagihan iuran berdasarkan ID' })
  async payIuran(
    @Param('id') iuranId: string,
    @CurrentUser('id') userId: string,
  ) {
    return this.iuranService.payIuran(iuranId, userId);
  }
}