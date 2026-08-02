import { Test, TestingModule } from '@nestjs/testing';
import { NotulenController } from './notulen.controller';

describe('NotulenController', () => {
  let controller: NotulenController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NotulenController],
    }).compile();

    controller = module.get<NotulenController>(NotulenController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
