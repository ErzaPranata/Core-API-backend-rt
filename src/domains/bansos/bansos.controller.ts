import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { BansosService } from './bansos.service';
import { CreateBansosDto } from './dto/create-bansos.dto';
import { JwtAuthGuard } from '../../shared/guards/jwt-auth.guard';
import { RolesGuard } from '../../shared/guards/roles.guard';
import { Roles } from '../../shared/decorators/roles.decorator';

@ApiTags('Bantuan Sosial Warga (Bansos)')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('bansos')
export class BansosController {
  constructor(private readonly bansosService: BansosService) {}

  @Post()
  @Roles(Role.KETUA_RT)
  @ApiOperation({ summary: 'Tambah Penerima Bansos (Khusus Ketua RT)' })
  async createPenerima(@Body() dto: CreateBansosDto) {
    return this.bansosService.createPenerima(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Lihat Daftar Penerima Bansos RT' })
  async getAllBansos() {
    return this.bansosService.getAllBansos();
  }
}