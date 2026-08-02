import { Test, TestingModule } from '@nestjs/testing';
import { IuranController } from './iuran.controller';

describe('IuranController', () => {
  let controller: IuranController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [IuranController],
    }).compile();

    controller = module.get<IuranController>(IuranController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
