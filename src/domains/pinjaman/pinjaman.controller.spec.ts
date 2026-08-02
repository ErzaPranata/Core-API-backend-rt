import { Test, TestingModule } from '@nestjs/testing';
import { PinjamanController } from './pinjaman.controller';

describe('PinjamanController', () => {
  let controller: PinjamanController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PinjamanController],
    }).compile();

    controller = module.get<PinjamanController>(PinjamanController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
