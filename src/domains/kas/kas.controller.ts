import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { KasService } from './kas.service';
import { CreateKasDto } from './dto/create-kas.dto';
import { JwtAuthGuard } from '../../shared/guards/jwt-auth.guard';
import { RolesGuard } from '../../shared/guards/roles.guard';
import { Roles } from '../../shared/decorators/roles.decorator';

@ApiTags('Kas & Keuangan RT')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('kas')
export class KasController {
  constructor(private readonly kasService: KasService) {}

  @Post()
  @Roles(Role.BENDAHARA, Role.KETUA_RT)
  @ApiOperation({ summary: 'Catat transaksi Kas RT Baru (Khusus Bendahara & Ketua RT)' })
  async createTransaksi(@Body() dto: CreateKasDto) {
    return this.kasService.createTransaksi(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Melihat rekap Kas RT & Saldo per Rekening (Bisa diakses seluruh user)' })
  async getRekapKas() {
    return this.kasService.getRekapKas();
  }
}