import { CreateTodoUseCase } from '@/domain/contracts/use-cases/todo';
import { ITodo } from '@/domain/entities';

export abstract class TodoRepository {
  abstract getAll(): Promise<ITodo[]>;
  abstract create(params: CreateTodoUseCase.Input): Promise<CreateTodoUseCase.Output>;
}
