// Middleware genérico que valida el body de la petición con un esquema de Joi.

// Recibe un esquema y devuelve un middleware. Así sirve para cualquier ruta:
// router.post('/', validate(gameSchema), createGame)
const validate = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body, {
    abortEarly: false, // junta todos los errores, no solo el primero
  });

  // Si algo no cumple las reglas, cortamos acá con 400 (Bad Request) y no se llega al controlador.
  if (error) {
    return res.status(400).json({
      message: 'Datos inválidos',
      errors: error.details.map((detail) => detail.message),
    });
  }

  // value son los datos ya limpios (con trim y valores por defecto aplicados).
  req.body = value;
  next();
};

export default validate;
