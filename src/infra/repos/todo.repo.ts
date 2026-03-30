import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { TodoRepository } from '@/domain/contracts/repos';
import { CreateTodoUseCase } from '@/domain/contracts/use-cases/todo';
import { ITodo } from '@/domain/entities';
import { TodoSchema } from '@/infra/entities';

export class TodoRepo extends TodoRepository {
  constructor(@InjectRepository(TodoSchema) private readonly repo: Repository<TodoSchema>) {
    super();
  }

  async getAll(): Promise<ITodo[]> {
    return this.repo.find();
  }

  async create({ text }: CreateTodoUseCase.Input): Promise<CreateTodoUseCase.Output> {
    return this.repo.save({ text });
  }
}
