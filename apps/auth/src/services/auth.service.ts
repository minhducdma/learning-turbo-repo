import { User } from '@employee-management/db';
import { LoginRequest, LoginResponse } from '@employee-management/dtos';
import { EntityRepository } from '@mikro-orm/core';
import { InjectRepository } from '@mikro-orm/nestjs';
import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { TokenService } from '../services/token.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly tokenService: TokenService,
    @InjectRepository(User)
    private readonly userRepository: EntityRepository<User>
  ) {}

  async login(body: LoginRequest): Promise<LoginResponse> {
    const { email, password } = body;

    try {
      const user = await this.userRepository.findOne({ email });

      if (!user) {
        return {
          success: false,
          error: 'Invalid username or password',
        } as LoginResponse;
      }

      const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

      if (!isPasswordValid) {
        return {
          success: false,
          error: 'Invalid username or password',
        } as LoginResponse;
      }

      const token = await this.tokenService.createToken({
        sub: user.id.toString(),
        username: user.email,
        email: user.email,
        name: user.name,
        roles: [], // TODO: Add roles to user entity
      });

      return {
        success: true,
        token,
        user: {
          id: user.id.toString(),
          username: user.email,
          email: user.email,
          name: user.name,
          roles: [], // TODO: Add roles to user entity
        },
      };
    } catch (error) {
      console.error('Login error:', error);
      return {
        success: false,
        error: 'Authentication failed',
      } as LoginResponse;
    }
  }
}
