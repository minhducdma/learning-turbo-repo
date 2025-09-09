import {
  // Schemas
  CreateUserRequestSchema,
  DeleteUserParamsSchema,
  GetAllUsersRequestSchema,
  GetUserByIdRequestSchema,
  UpdateUserBodySchema,
  UpdateUserParamsSchema,
  // Types
  type CreateUserRequest,
  type CreateUserResponse,
  type DeleteUserParams,
  type DeleteUserResponse,
  type GetAllUsersRequest,
  type GetAllUsersResponse,
  type GetUserByIdRequest,
  type GetUserByIdResponse,
  type UpdateUserBody,
  type UpdateUserParams,
  type UpdateUserResponse,
} from '@employee-management/dtos';
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { createZodPipe } from '../common/pipes/zod-validation.pipe';

@Controller('users')
export class UsersController {
  @Get()
  findAll(
    @Query(createZodPipe(GetAllUsersRequestSchema)) query: GetAllUsersRequest,
  ): GetAllUsersResponse {
    // Mock implementation - replace with actual service call
    // You can use query.page, query.limit, etc.
    console.log(
      `Getting users with page: ${query.page}, limit: ${query.limit}`,
    );
    return [
      {
        id: 1,
        name: 'John Doe',
        email: 'john@example.com',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];
  }

  @Get(':id')
  findOne(
    @Param(createZodPipe(GetUserByIdRequestSchema)) params: GetUserByIdRequest,
  ): GetUserByIdResponse {
    // Mock implementation - replace with actual service call
    return {
      id: params.id,
      name: 'John Doe',
      email: 'john@example.com',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  }

  @Post()
  create(
    @Body(createZodPipe(CreateUserRequestSchema))
    createUserDto: CreateUserRequest,
  ): CreateUserResponse {
    // Mock implementation - replace with actual service call
    return {
      id: 1,
      name: createUserDto.name,
      email: createUserDto.email,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  }

  @Put(':id')
  update(
    @Param(createZodPipe(UpdateUserParamsSchema)) params: UpdateUserParams,
    @Body(createZodPipe(UpdateUserBodySchema)) updateUserDto: UpdateUserBody,
  ): UpdateUserResponse {
    // Mock implementation - replace with actual service call
    return {
      id: params.id,
      name: updateUserDto.name || 'John Doe',
      email: updateUserDto.email || 'john@example.com',
      createdAt: new Date(Date.now() - 86400000).toISOString(), // Yesterday
      updatedAt: new Date().toISOString(),
    };
  }

  @Delete(':id')
  remove(
    @Param(createZodPipe(DeleteUserParamsSchema)) params: DeleteUserParams,
  ): DeleteUserResponse {
    // Mock implementation - replace with actual service call
    return { message: `User with ID ${params.id} deleted successfully` };
  }
}
