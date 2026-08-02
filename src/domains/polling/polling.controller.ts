import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { PollingService } from './polling.service';
import { CreatePollingDto } from './dto/create-polling.dto';
import { JwtAuthGuard } from '../../shared/guards/jwt-auth.guard';
import { RolesGuard } from '../../shared/guards/roles.guard';
import { Roles } from '../../shared/decorators/roles.decorator';
import { CurrentUser } from '../../shared/decorators/current-user.decorator';

@ApiTags('Aspirasi & Polling Warga')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('polling')
export class PollingController {
  constructor(private readonly pollingService: PollingService) {}

  @Post()
  @Roles(Role.KETUA_RT)
  @ApiOperation({ summary: 'Buat agenda polling / voting baru (Khusus Ketua RT)' })
  async createPolling(@Body() dto: CreatePollingDto) {
    return this.pollingService.createPolling(dto);
  }

  @Post(':pollingId/vote/:optionId')
  @ApiOperation({ summary: 'Warga memberikan suara (1 Warga = 1 Vote)' })
  async vote(
    @Param('pollingId') pollingId: string,
    @Param('optionId') optionId: string,
    @CurrentUser('id') userId: string,
  ) {
    return this.pollingService.vote(pollingId, optionId, userId);
  }

  @Get()
  @ApiOperation({ summary: 'Melihat seluruh polling aktif beserta persentase realtime' })
  async getAllPolling() {
    return this.pollingService.getAllPolling();
  }
}