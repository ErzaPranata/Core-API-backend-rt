import { Test, TestingModule } from '@nestjs/testing';
import { TamuController } from './tamu.controller';

describe('TamuController', () => {
  let controller: TamuController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TamuController],
    }).compile();

    controller = module.get<TamuController>(TamuController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
