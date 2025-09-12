import { Body, Controller, Get, HttpStatus, Post, Res } from '@nestjs/common';
import { Response } from 'express';
import { LoginDto } from '../dtos/login.dto';
import { AuthService } from '../services/auth.service';
import { KeyManager } from '../services/key.manager';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly keyManager: KeyManager
  ) {}

  @Post('login')
  async login(@Body() body: LoginDto, @Res() res: any) {
    const { username, password } = body;

    if (!username || !password) {
      return res.status(HttpStatus.BAD_REQUEST).json({
        success: false,
        error: 'Username and password are required',
      });
    }

    const result = await this.authService.login(username, password);

    if (!result.success) {
      return res.status(HttpStatus.UNAUTHORIZED).json(result);
    }

    res.json(result);
  }

  @Get('jwks')
  async getJwks(@Res() res: any) {
    try {
      const jwks = await this.keyManager.getJwks();
      res.json(jwks);
    } catch (error) {
      console.error('Error getting JWKS:', error);
      res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json({ error: 'Failed to get JWKS' });
    }
  }
}
