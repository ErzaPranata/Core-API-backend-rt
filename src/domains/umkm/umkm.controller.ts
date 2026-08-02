import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { UmkmService } from './umkm.service';
import { CreateUmkmDto } from './dto/create-umkm.dto';
import { JwtAuthGuard } from '../../shared/guards/jwt-auth.guard';
import { CurrentUser } from '../../shared/decorators/current-user.decorator';

@ApiTags('Direktori UMKM Warga')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard)
@Controller('umkm')
export class UmkmController {
  constructor(private readonly umkmService: UmkmService) {}

  @Post()
  @ApiOperation({ summary: 'Daftarkan Usaha UMKM Warga' })
  async createUmkm(
    @CurrentUser('id') userId: string,
    @Body() dto: CreateUmkmDto,
  ) {
    return this.umkmService.createUmkm(userId, dto);
  }

  @Get()
  @ApiOperation({ summary: 'Lihat Direktori UMKM Warga RT' })
  async getAllUmkm() {
    return this.umkmService.getAllUmkm();
  }
}