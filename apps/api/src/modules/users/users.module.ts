import { DbModule, User } from '@employee-management/db';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { CreateUserHandler } from './commands/handlers/create-user.handler';
import { DeleteUserHandler } from './commands/handlers/delete-user.handler';
import { UpdateUserHandler } from './commands/handlers/update-user.handler';
import { GetAllUsersHandler } from './queries/handlers/get-all-users.handler';
import { GetUserByIdHandler } from './queries/handlers/get-user-by-id.handler';
import { UsersController } from './users.controller';

export const CommandHandlers = [
  CreateUserHandler,
  UpdateUserHandler,
  DeleteUserHandler,
];
export const QueryHandlers = [GetUserByIdHandler, GetAllUsersHandler];

@Module({
  imports: [CqrsModule, DbModule, MikroOrmModule.forFeature([User])],
  controllers: [UsersController],
  providers: [...CommandHandlers, ...QueryHandlers],
})
export class UsersModule {}
