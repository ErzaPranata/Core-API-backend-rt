import { Test, TestingModule } from '@nestjs/testing';
import { NotulenService } from './notulen.service';

describe('NotulenService', () => {
  let service: NotulenService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [NotulenService],
    }).compile();

    service = module.get<NotulenService>(NotulenService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
