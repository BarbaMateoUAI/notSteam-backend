// Esquemas de Joi para validar los datos de registro y login.
import Joi from 'joi';
import opciones from './joiOptions.js';

// POST /api/auth/register
export const registerSchema = Joi.object({
  nombre: Joi.string().trim().min(2).max(50).required().label('nombre'),
  email: Joi.string().trim().lowercase().email().required().label('email'),
  password: Joi.string().min(6).max(50).required().label('contraseña'),
}).prefs(opciones);

// POST /api/auth/login: acá no se controla el largo, solo que vengan los dos datos.
export const loginSchema = Joi.object({
  email: Joi.string().trim().lowercase().email().required().label('email'),
  password: Joi.string().required().label('contraseña'),
}).prefs(opciones);
