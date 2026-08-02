import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './domains/auth/auth.module';
import { WargaModule } from './domains/warga/warga.module';
import { IuranModule } from './domains/iuran/iuran.module';
import { SuratModule } from './domains/surat/surat.module';
import { TamuModule } from './domains/tamu/tamu.module';
import { LaporanModule } from './domains/laporan/laporan.module';
import { PengumumanModule } from './domains/pengumuman/pengumuman.module';
import { DashboardModule } from './domains/dashboard/dashboard.module';
import { KasModule } from './domains/kas/kas.module';
import { InventarisModule } from './domains/inventaris/inventaris.module';
import { PollingModule } from './domains/polling/polling.module';
import { PengaturanModule } from './domains/pengaturan/pengaturan.module';
import { TabunganModule } from './domains/tabungan/tabungan.module';
import { ArisanModule } from './domains/arisan/arisan.module';
import { PinjamanModule } from './domains/pinjaman/pinjaman.module';
import { UmkmModule } from './domains/umkm/umkm.module';
import { BansosModule } from './domains/bansos/bansos.module';
import { KegiatanModule } from './domains/kegiatan/kegiatan.module';
import { NotulenModule } from './domains/notulen/notulen.module';
import { StrukturModule } from './domains/struktur/struktur.module';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    WargaModule,
    IuranModule,
    SuratModule,
    TamuModule,
    LaporanModule,
    PengumumanModule,
    DashboardModule,
    KasModule,
    InventarisModule,
    PollingModule,
    PengaturanModule,
    TabunganModule,
    ArisanModule,
    PinjamanModule,
    UmkmModule,
    BansosModule,
    KegiatanModule,
    NotulenModule,
    StrukturModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}