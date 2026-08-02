import { Module } from '@nestjs/common';
import { TamuController } from './tamu.controller';
import { TamuService } from './tamu.service';

@Module({
  controllers: [TamuController],
  providers: [TamuService]
})
export class TamuModule {}
