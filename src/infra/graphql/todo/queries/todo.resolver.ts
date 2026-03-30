import { Query, Resolver } from '@nestjs/graphql';

import { GetAllTodosUseCase } from '@/domain/contracts/use-cases/todo';
import { TodoSchema } from '@/infra/entities';

@Resolver(() => TodoSchema)
export class TodoResolver {
  constructor(private readonly todoService: GetAllTodosUseCase) {}

  @Query(() => [TodoSchema])
  async getAll(): Promise<TodoSchema[]> {
    return this.todoService.getAll();
  }
}
