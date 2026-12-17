// Rutas públicas de autenticación: /api/auth/register y /api/auth/login.
import { Router } from 'express';
import { register, login } from '../controllers/auth.controller.js';
import validate from '../middlewares/validate.js';
import { registerSchema, loginSchema } from '../validations/auth.validation.js';

const router = Router();

// Se montan en /api/auth (ver app.js).
router.post('/register', validate(registerSchema), register);
router.post('/login', validate(loginSchema), login);

export default router;
