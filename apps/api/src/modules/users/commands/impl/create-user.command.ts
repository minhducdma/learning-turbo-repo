import { CreateUserRequest } from '@employee-management/dtos';

export class CreateUserCommand {
  constructor(public readonly createUserDto: CreateUserRequest) {}
}
