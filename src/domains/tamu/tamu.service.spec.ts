import { Test, TestingModule } from '@nestjs/testing';
import { TamuService } from './tamu.service';

describe('TamuService', () => {
  let service: TamuService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TamuService],
    }).compile();

    service = module.get<TamuService>(TamuService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
