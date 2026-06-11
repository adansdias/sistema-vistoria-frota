import { Router } from 'express';
import { AuthController } from '../controllers/AuthController.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';

const authController = new AuthController();

export const authRoutes = Router();

authRoutes.post('/login', authController.login);
authRoutes.get('/me', authMiddleware, authController.me);
