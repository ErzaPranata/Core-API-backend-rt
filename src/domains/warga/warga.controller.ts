import { Body, Controller, Get, Patch, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { WargaService } from './warga.service';
import { JwtAuthGuard } from '../../shared/guards/jwt-auth.guard';
import { CurrentUser } from '../../shared/decorators/current-user.decorator';
import { UpdateWargaDto } from './dto/update-warga.dto';

@ApiTags('Warga (Kelola Profil & Data)')
@ApiBearerAuth('JWT-auth') // Mengaktifkan gembok Authorization di Swagger
@UseGuards(JwtAuthGuard)  // Mengunci semua endpoint di controller ini pakai JWT
@Controller('warga')
export class WargaController {
  constructor(private readonly wargaService: WargaService) {}

  @Get('me')
  @ApiOperation({ summary: 'Ambil data profil warga yang sedang login' })
  @ApiResponse({ status: 200, description: 'Berhasil mengambil profil' })
  async getMyProfile(@CurrentUser('id') userId: string) {
    return this.wargaService.getMyProfile(userId);
  }

  @Get()
  @ApiOperation({ summary: 'Ambil semua daftar warga' })
  async getAllWarga() {
    return this.wargaService.getAllWarga();
  }

  @Patch('me')
  @ApiOperation({ summary: 'Update profil warga yang sedang login' })
  async updateMyProfile(
    @CurrentUser('id') userId: string,
    @Body() dto: UpdateWargaDto,
  ) {
    return this.wargaService.updateMyProfile(userId, dto);
  }
}