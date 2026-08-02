import { Module } from '@nestjs/common';
import { ArisanController } from './arisan.controller';
import { ArisanService } from './arisan.service';

@Module({
  controllers: [ArisanController],
  providers: [ArisanService]
})
export class ArisanModule {}
