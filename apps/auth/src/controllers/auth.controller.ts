import type { LoginRequest, LoginResponse } from '@employee-management/dtos';
import {
  Body,
  Controller,
  Get,
  HttpException,
  HttpStatus,
  Post,
} from '@nestjs/common';
import { AuthService } from '../services/auth.service';
import { KeyManager } from '../services/key.manager';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly keyManager: KeyManager
  ) {}

  @Post('login')
  async login(@Body() body: LoginRequest): Promise<LoginResponse> {
    const { email, password } = body;

    const result = await this.authService.login({ email, password });

    if (!result.success) {
      throw new HttpException(result, HttpStatus.UNAUTHORIZED);
    }

    return result;
  }

  @Get('jwks')
  async getJwks() {
    try {
      return await this.keyManager.getJwks();
    } catch (error) {
      console.error('Error getting JWKS:', error);
      throw new HttpException(
        { error: 'Failed to get JWKS' },
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }
}
