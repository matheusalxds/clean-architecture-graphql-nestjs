import { TodoRepository } from '@/domain/contracts/repos';
import { GetAllTodosUseCase } from '@/domain/contracts/use-cases/todo';

export class GetAllUC extends GetAllTodosUseCase {
  constructor(private readonly repo: TodoRepository) {
    super();
  }

  async getAll(): Promise<GetAllTodosUseCase.Output> {
    return this.repo.getAll();
  }
}
