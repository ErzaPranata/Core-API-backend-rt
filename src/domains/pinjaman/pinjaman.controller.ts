import { Body, Controller, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { PinjamanService } from './pinjaman.service';
import { CreatePinjamanDto } from './dto/create-pinjaman.dto';
import { JwtAuthGuard } from '../../shared/guards/jwt-auth.guard';
import { RolesGuard } from '../../shared/guards/roles.guard';
import { Roles } from '../../shared/decorators/roles.decorator';
import { CurrentUser } from '../../shared/decorators/current-user.decorator';

@ApiTags('Pinjaman Warga')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('pinjaman')
export class PinjamanController {
  constructor(private readonly pinjamanService: PinjamanService) {}

  @Post()
  @ApiOperation({ summary: 'Warga Mengajukan Pinjaman RT' })
  async ajukanPinjaman(
    @CurrentUser('id') userId: string,
    @Body() dto: CreatePinjamanDto,
  ) {
    return this.pinjamanService.ajukanPinjaman(userId, dto);
  }

  @Patch(':id/approval')
  @Roles(Role.KETUA_RT, Role.BENDAHARA)
  @ApiOperation({ summary: 'Approve/Reject Pinjaman (RT/Bendahara)' })
  async updateStatus(@Param('id') id: string, @Body('status') status: 'APPROVED' | 'REJECTED') {
    return this.pinjamanService.updateStatus(id, status);
  }

  @Post(':id/angsuran')
  @Roles(Role.BENDAHARA, Role.KETUA_RT)
  @ApiOperation({ summary: 'Catat Pembayaran Angsuran Pinjaman' })
  async bayarAngsuran(@Param('id') pinjamanId: string, @Body('jumlah') jumlah: number) {
    return this.pinjamanService.bayarAngsuran(pinjamanId, jumlah);
  }

  @Get()
  @ApiOperation({ summary: 'Lihat Seluruh Pinjaman Warga' })
  async getAllPinjaman() {
    return this.pinjamanService.getAllPinjaman();
  }
}