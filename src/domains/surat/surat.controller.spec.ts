import { Test, TestingModule } from '@nestjs/testing';
import { SuratController } from './surat.controller';

describe('SuratController', () => {
  let controller: SuratController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SuratController],
    }).compile();

    controller = module.get<SuratController>(SuratController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
