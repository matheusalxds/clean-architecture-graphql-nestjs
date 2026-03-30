import { ITodo } from '@/domain/entities';

export abstract class GetAllTodosUseCase {
  abstract getAll(): Promise<GetAllTodosUseCase.Output>;
}

export namespace GetAllTodosUseCase {
  export type Output = ITodo[];
}
