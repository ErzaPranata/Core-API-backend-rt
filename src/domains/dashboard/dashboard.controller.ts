import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { DashboardService } from './dashboard.service';
import { JwtAuthGuard } from '../../shared/guards/jwt-auth.guard';
import { RolesGuard } from '../../shared/guards/roles.guard';
import { Roles } from '../../shared/decorators/roles.decorator';
import { CurrentUser } from '../../shared/decorators/current-user.decorator';

@ApiTags('Dashboard Analytics')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get('summary')
  @Roles(Role.KETUA_RT, Role.BENDAHARA, Role.SATPAM)
  @ApiOperation({ summary: 'Ambil rekap statistik ringkas untuk Dashboard Pengurus RT' })
  async getSummary() {
    return this.dashboardService.getSummary();
  }

  @Get('me')
  @ApiOperation({ summary: 'Ambil rekap personal dashboard akun warga yang sedang login' })
  async getMyDashboardSummary(@CurrentUser('id') userId: string) {
    return this.dashboardService.getMyDashboardSummary(userId);
  }
}