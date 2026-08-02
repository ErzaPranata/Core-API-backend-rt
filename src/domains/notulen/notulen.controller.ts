import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { NotulenService } from './notulen.service';
import { CreateNotulenDto } from './dto/create-notulen.dto';
import { JwtAuthGuard } from '../../shared/guards/jwt-auth.guard';
import { RolesGuard } from '../../shared/guards/roles.guard';
import { Roles } from '../../shared/decorators/roles.decorator';

@ApiTags('Notulen Rapat RT')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('notulen')
export class NotulenController {
  constructor(private readonly notulenService: NotulenService) {}

  @Post()
  @Roles(Role.KETUA_RT)
  @ApiOperation({ summary: 'Catat Notulen Hasil Rapat' })
  async createNotulen(@Body() dto: CreateNotulenDto) {
    return this.notulenService.createNotulen(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Lihat Riwayat Notulen Rapat' })
  async getAllNotulen() {
    return this.notulenService.getAllNotulen();
  }
}