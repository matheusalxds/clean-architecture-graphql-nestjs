import { ITodo } from '@/domain/entities';

export abstract class CreateTodoUseCase {
  abstract create(params: CreateTodoUseCase.Input): Promise<CreateTodoUseCase.Output>;
}

export namespace CreateTodoUseCase {
  export type Input = Pick<ITodo, 'text'>;
  export type Output = ITodo;
}
