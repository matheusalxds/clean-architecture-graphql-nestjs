import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { TodoRepository } from '@/domain/contracts/repos';
import { TodoSchema } from '@/infra/entities';
import { TodoRepo } from '@/infra/repos/todo.repo';

@Module({
  imports: [TypeOrmModule.forFeature([TodoSchema])],
  providers: [{ provide: TodoRepository, useClass: TodoRepo }],
  exports: [TodoRepository],
})
export class ReposModule {}
