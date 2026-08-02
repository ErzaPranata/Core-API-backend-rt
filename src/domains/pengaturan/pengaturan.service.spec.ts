import { Test, TestingModule } from '@nestjs/testing';
import { PengaturanService } from './pengaturan.service';

describe('PengaturanService', () => {
  let service: PengaturanService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PengaturanService],
    }).compile();

    service = module.get<PengaturanService>(PengaturanService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
