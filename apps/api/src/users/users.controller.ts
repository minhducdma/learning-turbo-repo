import type {
  CreateUserDto,
  UpdateUserDto,
  UserResponseDto,
} from '@employee-management/shared-types';
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';

@Controller('users')
export class UsersController {
  @Get()
  findAll(): UserResponseDto[] {
    // Mock implementation - replace with actual service call
    return [
      {
        id: 1,
        name: 'John Doe',
        email: 'john@example.com',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): UserResponseDto {
    // Mock implementation - replace with actual service call
    return {
      id,
      name: 'John Doe',
      email: 'john@example.com',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  }

  @Post()
  create(@Body() createUserDto: CreateUserDto): UserResponseDto {
    // Mock implementation - replace with actual service call
    return {
      id: 1,
      name: createUserDto.name,
      email: createUserDto.email,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUserDto: UpdateUserDto,
  ): UserResponseDto {
    // Mock implementation - replace with actual service call
    return {
      id,
      name: updateUserDto.name || 'John Doe',
      email: updateUserDto.email || 'john@example.com',
      createdAt: new Date(Date.now() - 86400000), // Yesterday
      updatedAt: new Date(),
    };
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number): { message: string } {
    // Mock implementation - replace with actual service call
    return { message: `User with ID ${id} deleted successfully` };
  }
}
