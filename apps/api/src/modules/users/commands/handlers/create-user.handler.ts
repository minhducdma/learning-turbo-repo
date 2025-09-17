import { User } from '@employee-management/db';
import { EntityManager } from '@mikro-orm/core';
import { ConflictException, Inject } from '@nestjs/common';
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import {
  type IRedisService,
  REDIS_SERVICE_TOKEN,
} from 'src/infrastructures/redis/interfaces/redis.service.interface';
import { CreateUserCommand } from '../impl/create-user.command';

@CommandHandler(CreateUserCommand)
export class CreateUserHandler implements ICommandHandler<CreateUserCommand> {
  constructor(
    private readonly em: EntityManager,
    @Inject(REDIS_SERVICE_TOKEN) private readonly redisService: IRedisService,
  ) {}

  async execute(command: CreateUserCommand): Promise<User> {
    const { createUserDto } = command;
    const { email, name } = createUserDto;

    const existingUser = await this.em.findOne(User, { email });
    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }

    const user = this.em.create(User, { name, email, passwordHash: '' });
    await this.em.persistAndFlush(user);
    await this.redisService.deleteByPattern('users*');
    return user;
  }
}
