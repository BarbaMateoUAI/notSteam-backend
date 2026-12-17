// Esquemas de Joi para validar los datos al crear o editar un juego.
import Joi from 'joi';
import opciones from './joiOptions.js';

// Se usa para crear (POST) y para editar (PUT): en los dos casos se manda el juego completo.
export const gameSchema = Joi.object({
  titulo: Joi.string().trim().min(2).max(80).required().label('título'),
  descripcion: Joi.string().trim().min(10).max(500).required().label('descripción'),
  genero: Joi.string().trim().required().label('género'),
  plataforma: Joi.string().trim().required().label('plataforma'),
  precio: Joi.number().min(0).required().label('precio'),
  descuento: Joi.number().min(0).max(90).default(0).label('descuento'),
  imagen: Joi.string().trim().uri({ scheme: ['http', 'https'] }).required().label('imagen'),
  activo: Joi.boolean().default(true).label('activo'),
}).prefs(opciones);

// Se usa en PATCH /api/games/:id/status para la baja lógica (activar o desactivar).
export const statusSchema = Joi.object({
  activo: Joi.boolean().required().label('activo'),
}).prefs(opciones);
