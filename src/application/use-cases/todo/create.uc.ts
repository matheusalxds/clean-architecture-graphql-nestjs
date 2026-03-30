import { TodoRepository } from '@/domain/contracts/repos';
import { CreateTodoUseCase } from '@/domain/contracts/use-cases/todo';

export class CreateUC extends CreateTodoUseCase {
  constructor(private readonly repo: TodoRepository) {
    super();
  }

  async create(params: CreateTodoUseCase.Input): Promise<CreateTodoUseCase.Output> {
    return this.repo.create(params);
  }
}
