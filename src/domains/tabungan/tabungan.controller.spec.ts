import { Test, TestingModule } from '@nestjs/testing';
import { TabunganController } from './tabungan.controller';

describe('TabunganController', () => {
  let controller: TabunganController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TabunganController],
    }).compile();

    controller = module.get<TabunganController>(TabunganController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
