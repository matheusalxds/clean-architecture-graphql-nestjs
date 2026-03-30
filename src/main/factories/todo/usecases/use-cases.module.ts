import { Module } from '@nestjs/common';

import { CreateUC, GetAllUC } from '@/application/use-cases/todo';
import { TodoRepository } from '@/domain/contracts/repos';
import { CreateTodoUseCase, GetAllTodosUseCase } from '@/domain/contracts/use-cases/todo';
import { ReposModule } from '@/infra/repos';

@Module({
  imports: [ReposModule],
  providers: [
    {
      provide: GetAllTodosUseCase,
      useFactory: (repo: TodoRepository) => new GetAllUC(repo),
      inject: [TodoRepository],
    },
    {
      provide: CreateTodoUseCase,
      useFactory: (repo: TodoRepository) => new CreateUC(repo),
      inject: [TodoRepository],
    },
  ],
  exports: [GetAllTodosUseCase, CreateTodoUseCase],
})
export class UseCasesModule {}
