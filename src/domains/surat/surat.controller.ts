import { Body, Controller, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { SuratService } from './surat.service';
import { CreateSuratDto } from './dto/create-surat.dto';
import { UpdateStatusSuratDto } from './dto/update-status-surat.dto';
import { JwtAuthGuard } from '../../shared/guards/jwt-auth.guard';
import { RolesGuard } from '../../shared/guards/roles.guard';
import { Roles } from '../../shared/decorators/roles.decorator';
import { CurrentUser } from '../../shared/decorators/current-user.decorator';

@ApiTags('Surat Pengantar')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('surat')
export class SuratController {
  constructor(private readonly suratService: SuratService) {}

  @Post()
  @ApiOperation({ summary: 'Warga membuat pengajuan surat pengantar' })
  async createSurat(
    @CurrentUser('id') userId: string,
    @Body() dto: CreateSuratDto,
  ) {
    return this.suratService.createSurat(userId, dto);
  }

  @Get('me')
  @ApiOperation({ summary: 'Ambil daftar pengajuan surat milik warga yang sedang login' })
  async getMySurat(@CurrentUser('id') userId: string) {
    return this.suratService.getMySurat(userId);
  }

  @Get()
  @Roles(Role.KETUA_RT) // Khusus Ketua RT
  @ApiOperation({ summary: 'Ambil seluruh pengajuan surat warga (Khusus Ketua RT)' })
  async getAllSurat() {
    return this.suratService.getAllSurat();
  }

  @Patch(':id/status')
  @Roles(Role.KETUA_RT) // Khusus Ketua RT
  @ApiOperation({ summary: 'Approve atau Reject surat pengantar (Khusus Ketua RT)' })
  async updateStatus(
    @Param('id') id: string,
    @Body() dto: UpdateStatusSuratDto,
  ) {
    return this.suratService.updateStatus(id, dto);
  }
}