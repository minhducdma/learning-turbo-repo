import { validateUser } from '@/data/users';
import { tokenService } from './token-service';

interface LoginResult {
  success: boolean;
  token?: string;
  user?: {
    id: string;
    username: string;
    email?: string;
    name?: string;
    roles: string[];
  };
  error?: string;
}

class AuthService {
  async login(username: string, password: string): Promise<LoginResult> {
    try {
      const user = await validateUser(username, password);

      if (!user) {
        return {
          success: false,
          error: 'Invalid username or password',
        };
      }

      const token = await tokenService.createToken({
        sub: user.id,
        username: user.username,
        email: user.email,
        name: user.name,
        roles: user.roles,
      });

      return {
        success: true,
        token,
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          name: user.name,
          roles: user.roles,
        },
      };
    } catch (error) {
      console.error('Login error:', error);
      return {
        success: false,
        error: 'Authentication failed',
      };
    }
  }
}

export const authService = new AuthService();
