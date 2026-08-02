import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { StrukturService } from './struktur.service';
import { CreateStrukturDto } from './dto/create-struktur.dto';
import { JwtAuthGuard } from '../../shared/guards/jwt-auth.guard';
import { RolesGuard } from '../../shared/guards/roles.guard';
import { Roles } from '../../shared/decorators/roles.decorator';

@ApiTags('Struktur Organisasi RT')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('struktur')
export class StrukturController {
  constructor(private readonly strukturService: StrukturService) {}

  @Post()
  @Roles(Role.KETUA_RT)
  @ApiOperation({ summary: 'Tambah/Atur Pengurus RT' })
  async createPengurus(@Body() dto: CreateStrukturDto) {
    return this.strukturService.createPengurus(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Lihat Bagian & Struktur Organisasi RT' })
  async getAllStruktur() {
    return this.strukturService.getAllStruktur();
  }
}