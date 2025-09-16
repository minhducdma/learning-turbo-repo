import type { LoginRequest, LoginResponse } from '@employee-management/dtos';
import {
  Body,
  Controller,
  Get,
  HttpException,
  HttpStatus,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import type { Request } from 'express';
import { RevocationGuard } from '../guards/revocation.guard';
import { AuthService } from '../services/auth.service';
import { KeyManager } from '../services/key.manager';

@Controller('auth')
@UseGuards(RevocationGuard)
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

  @Post('logout')
  async logout(@Req() request: Request) {
    const authHeader =
      request.headers['authorization'] || request.headers['Authorization'];
    let bearer = '';
    if (Array.isArray(authHeader)) {
      bearer = authHeader[0];
    } else if (typeof authHeader === 'string') {
      bearer = authHeader;
    }
    if (!bearer || !bearer.startsWith('Bearer ')) {
      throw new HttpException(
        { error: 'Authorization header missing or malformed' },
        HttpStatus.BAD_REQUEST
      );
    }
    const token = bearer.split(' ')[1];
    if (!token) {
      throw new HttpException(
        { error: 'Token not found in Authorization header' },
        HttpStatus.BAD_REQUEST
      );
    }
    await this.authService.logout(token);
    return { success: true };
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
