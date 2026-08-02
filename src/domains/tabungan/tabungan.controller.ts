import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { TabunganService } from './tabungan.service';
import { TransaksiTabunganDto } from './dto/transaksi-tabungan.dto';
import { JwtAuthGuard } from '../../shared/guards/jwt-auth.guard';
import { RolesGuard } from '../../shared/guards/roles.guard';
import { Roles } from '../../shared/decorators/roles.decorator';
import { CurrentUser } from '../../shared/decorators/current-user.decorator';

@ApiTags('Tabungan Warga')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('tabungan')
export class TabunganController {
  constructor(private readonly tabunganService: TabunganService) {}

  @Post('transaksi')
  @Roles(Role.BENDAHARA, Role.KETUA_RT)
  @ApiOperation({ summary: 'Catat Setor/Tarik Tabungan Warga (Bendahara/RT)' })
  async transaksi(@Body() dto: TransaksiTabunganDto) {
    return this.tabunganService.transaksi(dto);
  }

  @Get('me')
  @ApiOperation({ summary: 'Melihat saldo & riwayat tabungan milik sendiri' })
  async getMyTabungan(@CurrentUser('id') userId: string) {
    return this.tabunganService.getMyTabungan(userId);
  }

  @Get()
  @Roles(Role.BENDAHARA, Role.KETUA_RT)
  @ApiOperation({ summary: 'Melihat seluruh data tabungan warga' })
  async getAllTabungan() {
    return this.tabunganService.getAllTabungan();
  }
}