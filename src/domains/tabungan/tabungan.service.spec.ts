import { Test, TestingModule } from '@nestjs/testing';
import { TabunganService } from './tabungan.service';

describe('TabunganService', () => {
  let service: TabunganService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TabunganService],
    }).compile();

    service = module.get<TabunganService>(TabunganService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
