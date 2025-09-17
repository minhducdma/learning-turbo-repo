import {
  type CreateUserRequest,
  type UpdateUserRequest,
} from '@employee-management/dtos';
import {
  Body,
  Controller,
  DefaultValuePipe,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { Cacheable } from 'src/infrastructures/redis/decorators/cache.decorator';
import { CreateUserCommand } from './commands/impl/create-user.command';
import { DeleteUserCommand } from './commands/impl/delete-user.command';
import { UpdateUserCommand } from './commands/impl/update-user.command';
import { GetAllUsersQuery } from './queries/impl/get-all-users.query';
import { GetUserByIdQuery } from './queries/impl/get-user-by-id.query';

@Controller('users')
export class UsersController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  async create(@Body() createUserDto: CreateUserRequest) {
    return this.commandBus.execute(new CreateUserCommand(createUserDto));
  }

  @Get()
  @Cacheable()
  async findAll(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
  ) {
    return this.queryBus.execute(new GetAllUsersQuery(page, limit));
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.queryBus.execute(new GetUserByIdQuery(id));
  }

  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUserDto: UpdateUserRequest,
  ) {
    return this.commandBus.execute(new UpdateUserCommand(id, updateUserDto));
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    return this.commandBus.execute(new DeleteUserCommand(id));
  }
}
