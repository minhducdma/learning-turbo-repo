import { SignJWT } from 'jose';
import { KeyManager } from '../services/key.manager';
import { Injectable } from '@nestjs/common';

interface TokenPayload {
  sub: string;
  name?: string;
  email?: string;
  roles?: string[];
  [key: string]: any;
}

@Injectable()
export class TokenService {
  constructor(private readonly keyManager: KeyManager) {}

  async createToken(
    payload: TokenPayload,
    expiresIn: string = '1h'
  ): Promise<string> {
    const { kid, privateKey } = this.keyManager.getSigningKey();

    const now = Math.floor(Date.now() / 1000);
    const exp = now + this.parseExpiration(expiresIn);

    const jwt = await new SignJWT({ ...payload })
      .setProtectedHeader({ alg: 'RS256', kid })
      .setIssuedAt()
      .setExpirationTime(exp)
      .setIssuer('auth-service')
      .setAudience('app-services')
      .sign(privateKey);

    return jwt;
  }

  private parseExpiration(expiresIn: string): number {
    const unit = expiresIn.charAt(expiresIn.length - 1);
    const value = parseInt(expiresIn.slice(0, -1));

    switch (unit) {
      case 's':
        return value;
      case 'm':
        return value * 60;
      case 'h':
        return value * 60 * 60;
      case 'd':
        return value * 24 * 60 * 60;
      default:
        return 3600;
    }
  }
}
