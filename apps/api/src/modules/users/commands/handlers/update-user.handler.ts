import { User } from '@employee-management/db';
import { EntityManager } from '@mikro-orm/core';
import { Inject, NotFoundException } from '@nestjs/common';
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import {
  type IRedisService,
  REDIS_SERVICE_TOKEN,
} from 'src/infrastructures/redis/interfaces/redis.service.interface';
import { UpdateUserCommand } from '../impl/update-user.command';

@CommandHandler(UpdateUserCommand)
export class UpdateUserHandler implements ICommandHandler<UpdateUserCommand> {
  constructor(
    private readonly em: EntityManager,
    @Inject(REDIS_SERVICE_TOKEN) private readonly redisService: IRedisService,
  ) {}

  async execute(command: UpdateUserCommand): Promise<User> {
    const { id, userParams } = command;
    const user = await this.em.findOne(User, { id });
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    this.em.assign(user, userParams);
    await this.em.flush();
    await this.redisService.deleteByPattern('users*');
    return user;
  }
}
