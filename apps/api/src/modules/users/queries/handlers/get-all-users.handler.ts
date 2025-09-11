import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { GetAllUsersQuery } from '../impl/get-all-users.query';
import { EntityManager } from '@mikro-orm/core';
import { User } from '@employee-management/db';

@QueryHandler(GetAllUsersQuery)
export class GetAllUsersHandler implements IQueryHandler<GetAllUsersQuery> {
  constructor(private readonly em: EntityManager) {}

  async execute(query: GetAllUsersQuery): Promise<User[]> {
    const { page, limit } = query;
    const offset = (page - 1) * limit;
    return this.em.find(User, {}, { limit, offset });
  }
}
