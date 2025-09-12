import { Router } from 'express';
import { getJwks, login } from '../controllers/auth-controller';

const router = Router();

// API login
router.post('/login', login);

// API provide JWKS for backend to validate token
router.get('/jwks', getJwks);

export default router;
