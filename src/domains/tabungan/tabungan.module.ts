import { Module } from '@nestjs/common';
import { TabunganController } from './tabungan.controller';
import { TabunganService } from './tabungan.service';

@Module({
  controllers: [TabunganController],
  providers: [TabunganService]
})
export class TabunganModule {}
