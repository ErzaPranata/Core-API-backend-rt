import { Test, TestingModule } from '@nestjs/testing';
import { WargaService } from './warga.service';

describe('WargaService', () => {
  let service: WargaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [WargaService],
    }).compile();

    service = module.get<WargaService>(WargaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
