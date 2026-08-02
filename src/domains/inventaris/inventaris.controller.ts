import { Body, Controller, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { InventarisService } from './inventaris.service';
import { CreateInventarisDto } from './dto/create-inventaris.dto';
import { CreatePeminjamanDto } from './dto/create-peminjaman.dto';
import { JwtAuthGuard } from '../../shared/guards/jwt-auth.guard';
import { RolesGuard } from '../../shared/guards/roles.guard';
import { Roles } from '../../shared/decorators/roles.decorator';

@ApiTags('Inventaris & Peminjaman Aset RT')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('inventaris')
export class InventarisController {
  constructor(private readonly inventarisService: InventarisService) {}

  @Post()
  @Roles(Role.KETUA_RT, Role.BENDAHARA)
  @ApiOperation({ summary: 'Tambah aset barang baru (Khusus Pengurus RT)' })
  async createInventaris(@Body() dto: CreateInventarisDto) {
    return this.inventarisService.createInventaris(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Melihat seluruh daftar aset inventaris RT' })
  async getAllInventaris() {
    return this.inventarisService.getAllInventaris();
  }

  @Post('pinjam')
  @ApiOperation({ summary: 'Catat peminjaman barang inventaris' })
  async pinjamBarang(@Body() dto: CreatePeminjamanDto) {
    return this.inventarisService.pinjamBarang(dto);
  }

  @Patch('kembali/:id')
  @ApiOperation({ summary: 'Proses pengembalian barang inventaris' })
  async kembalikanBarang(@Param('id') id: string) {
    return this.inventarisService.kembalikanBarang(id);
  }

  @Get('peminjaman')
  @ApiOperation({ summary: 'Melihat seluruh riwayat peminjaman barang' })
  async getAllPeminjaman() {
    return this.inventarisService.getAllPeminjaman();
  }
}