import { SignJWT } from 'jose';
import { keyManager } from './key-manager';

interface TokenPayload {
  sub: string;
  name?: string;
  email?: string;
  roles?: string[];
  [key: string]: any;
}

class TokenService {
  async createToken(
    payload: TokenPayload,
    expiresIn: string = '1h'
  ): Promise<string> {
    const { kid, privateKey } = keyManager.getSigningKey();

    const now = Math.floor(Date.now() / 1000);
    const exp = now + this.parseExpiration(expiresIn);

    const jwt = await new SignJWT({ ...payload })
      .setProtectedHeader({ alg: 'RS256', kid }) // Sử dụng RS256 và thêm kid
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

export const tokenService = new TokenService();
