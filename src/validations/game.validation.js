// Esquemas de Joi para validar los datos al crear o editar un juego.
import Joi from 'joi';

// Mensajes de error en español. {#label} es el nombre del campo y {#limit} el número de la regla.
const mensajes = {
  'any.required': 'El campo {#label} es obligatorio',
  'string.empty': 'El campo {#label} no puede estar vacío',
  'string.base': 'El campo {#label} debe ser un texto',
  'string.min': 'El campo {#label} debe tener al menos {#limit} caracteres',
  'string.max': 'El campo {#label} debe tener como máximo {#limit} caracteres',
  'string.uri': 'El campo {#label} debe ser una URL válida (http o https)',
  'string.uriCustomScheme': 'El campo {#label} debe ser una URL válida (http o https)',
  'number.base': 'El campo {#label} debe ser un número',
  'number.min': 'El campo {#label} debe ser {#limit} o más',
  'number.max': 'El campo {#label} debe ser {#limit} o menos',
  'boolean.base': 'El campo {#label} debe ser verdadero o falso',
  'object.unknown': 'El campo {#label} no está permitido',
};

// Opciones comunes: los mensajes de arriba y sin comillas alrededor del nombre del campo.
const opciones = { messages: mensajes, errors: { wrap: { label: false } } };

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
