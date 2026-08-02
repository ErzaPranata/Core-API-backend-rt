import { Module } from '@nestjs/common';
import { NotulenController } from './notulen.controller';
import { NotulenService } from './notulen.service';

@Module({
  controllers: [NotulenController],
  providers: [NotulenService]
})
export class NotulenModule {}
