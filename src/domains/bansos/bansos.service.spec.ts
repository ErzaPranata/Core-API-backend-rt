import { Test, TestingModule } from '@nestjs/testing';
import { BansosService } from './bansos.service';

describe('BansosService', () => {
  let service: BansosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [BansosService],
    }).compile();

    service = module.get<BansosService>(BansosService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
