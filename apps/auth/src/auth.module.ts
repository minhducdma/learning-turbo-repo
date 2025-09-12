import { AuthController } from './controllers/auth.controller';
import { AuthService } from './services/auth.service';
import { KeyManager } from './services/key.manager';
import { TokenService } from './services/token.service';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [ConfigModule.forRoot()],
  controllers: [AuthController],
  providers: [AuthService, KeyManager, TokenService],
})
export class AuthModule {}
