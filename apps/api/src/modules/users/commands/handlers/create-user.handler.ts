import { User } from '@employee-management/db';
import { EntityManager } from '@mikro-orm/core';
import { ConflictException } from '@nestjs/common';
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { CreateUserCommand } from '../impl/create-user.command';

@CommandHandler(CreateUserCommand)
export class CreateUserHandler implements ICommandHandler<CreateUserCommand> {
  constructor(private readonly em: EntityManager) {}

  async execute(command: CreateUserCommand): Promise<User> {
    const { createUserDto } = command;
    const { email, name } = createUserDto;

    const existingUser = await this.em.findOne(User, { email });
    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }

    const user = this.em.create(User, { name, email, passwordHash: '' });
    await this.em.persistAndFlush(user);
    return user;
  }
}
