import { Module } from '@nestjs/common';
import { SuratController } from './surat.controller';
import { SuratService } from './surat.service';

@Module({
  controllers: [SuratController],
  providers: [SuratService]
})
export class SuratModule {}
