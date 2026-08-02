import { Test, TestingModule } from '@nestjs/testing';
import { WargaController } from './warga.controller';

describe('WargaController', () => {
  let controller: WargaController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [WargaController],
    }).compile();

    controller = module.get<WargaController>(WargaController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
