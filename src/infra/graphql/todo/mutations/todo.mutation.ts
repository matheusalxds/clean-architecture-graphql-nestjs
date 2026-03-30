import { Args, Mutation, Resolver } from '@nestjs/graphql';

import { CreateTodoUseCase } from '@/domain/contracts/use-cases/todo';
import { TodoSchema } from '@/infra/entities';
import { CreateTodoInput } from '@/infra/entities/inputs';

@Resolver(() => TodoSchema)
export class TodoMutation {
  constructor(private readonly todoService: CreateTodoUseCase) {}

  @Mutation(() => TodoSchema)
  async create(@Args('createTodo') params: CreateTodoInput): Promise<TodoSchema> {
    return this.todoService.create(params);
  }
}
