import { Test, TestingModule } from '@nestjs/testing';
import { PengaturanController } from './pengaturan.controller';

describe('PengaturanController', () => {
  let controller: PengaturanController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PengaturanController],
    }).compile();

    controller = module.get<PengaturanController>(PengaturanController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
