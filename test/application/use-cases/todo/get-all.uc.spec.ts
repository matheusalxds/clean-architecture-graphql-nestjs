import { Test } from '@nestjs/testing';
import { mock, MockProxy } from 'jest-mock-extended';

import { GetAllUC } from '@/application/use-cases/todo';
import { TodoRepository } from '@/domain/contracts/repos';
import { GetAllTodosUseCase } from '@/domain/contracts/use-cases/todo';
import { mockTodo } from '@/test/domain/entities';
import { throwError } from '@/test/utils';

describe('GetAllUC', () => {
  let mockTodoRepo: MockProxy<TodoRepository>;
  let getAllTodosUC: GetAllTodosUseCase;

  beforeAll(async () => {
    mockTodoRepo = mock();

    const app = await Test.createTestingModule({
      providers: [
        { provide: TodoRepository, useValue: mockTodoRepo },
        {
          provide: GetAllTodosUseCase,
          useFactory: (repo: TodoRepository) => new GetAllUC(repo),
          inject: [TodoRepository],
        },
      ],
    }).compile();

    getAllTodosUC = app.get(GetAllTodosUseCase);
  });

  describe('getAll()', () => {
    beforeEach(() => mockTodoRepo.getAll.mockResolvedValue([mockTodo()]));

    it('should call TodoRepo with correct params', async () => {
      // ACT
      await getAllTodosUC.getAll();

      // ASSERT
      expect(mockTodoRepo.getAll).toHaveBeenCalled();
      expect(mockTodoRepo.getAll).toHaveBeenCalledTimes(1);
    });

    it('should throw if TodoRepo throws', async () => {
      // ARRANGE
      const errorMsg = 'any_error';
      mockTodoRepo.getAll.mockRejectedValueOnce(throwError(errorMsg));

      // ACT
      const promise = getAllTodosUC.getAll();

      // ASSERT
      await expect(promise).rejects.toThrow(new Error(errorMsg));
    });

    it('should returns an array of todos', async () => {
      // ACT
      await getAllTodosUC.getAll();

      // ASSERT
      expect(mockTodoRepo.getAll).toHaveBeenCalled();
      expect(mockTodoRepo.getAll).toHaveBeenCalledTimes(1);
    });
  });
});
