import { Test, TestingModule } from '@nestjs/testing';
import { InventarisController } from './inventaris.controller';

describe('InventarisController', () => {
  let controller: InventarisController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [InventarisController],
    }).compile();

    controller = module.get<InventarisController>(InventarisController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
