import { authService } from '@/services/auth-service';
import { keyManager } from '@/services/key-manager';
import { Request, Response } from 'express';

export const login = async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        success: false,
        error: 'Username and password are required',
      });
    }

    const result = await authService.login(username, password);

    if (!result.success) {
      return res.status(401).json(result);
    }

    res.json(result);
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
};

export const getJwks = async (_req: Request, res: Response) => {
  try {
    const jwks = await keyManager.getJwks();
    res.json(jwks);
  } catch (error) {
    console.error('Error getting JWKS:', error);
    res.status(500).json({ error: 'Failed to get JWKS' });
  }
};
