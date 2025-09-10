import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { DeleteUserCommand } from '../impl/delete-user.command';
import { EntityManager } from '@mikro-orm/core';
import { User } from '@employee-management/db';
import { NotFoundException } from '@nestjs/common';

@CommandHandler(DeleteUserCommand)
export class DeleteUserHandler implements ICommandHandler<DeleteUserCommand> {
  constructor(private readonly em: EntityManager) {}

  async execute(command: DeleteUserCommand): Promise<any> {
    const { id } = command;
    const user = await this.em.findOne(User, { id });
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    await this.em.removeAndFlush(user);
    return { message: `User with ID ${id} deleted successfully` };
  }
}
