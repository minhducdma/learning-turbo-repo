import { User } from '@employee-management/db';
import { EntityManager } from '@mikro-orm/core';
import { Inject, NotFoundException } from '@nestjs/common';
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import {
  type IRedisService,
  REDIS_SERVICE_TOKEN,
} from 'src/infrastructures/redis/interfaces/redis.service.interface';
import { DeleteUserCommand } from '../impl/delete-user.command';

@CommandHandler(DeleteUserCommand)
export class DeleteUserHandler implements ICommandHandler<DeleteUserCommand> {
  constructor(
    private readonly em: EntityManager,
    @Inject(REDIS_SERVICE_TOKEN) private readonly redisService: IRedisService,
  ) {}

  async execute(command: DeleteUserCommand): Promise<any> {
    const { id } = command;
    const user = await this.em.findOne(User, { id });
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    await this.em.removeAndFlush(user);
    await this.redisService.deleteByPattern('users*');
    return { message: `User with ID ${id} deleted successfully` };
  }
}
