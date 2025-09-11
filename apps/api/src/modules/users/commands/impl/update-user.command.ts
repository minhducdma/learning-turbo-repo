import { UpdateUserRequest } from '@employee-management/dtos';

export class UpdateUserCommand {
  constructor(
    public readonly id: number,
    public readonly userParams: UpdateUserRequest,
  ) {}
}
