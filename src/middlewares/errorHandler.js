// Middleware centralizado para manejar errores y responder con un formato uniforme.

// Express lo reconoce como manejador de errores porque recibe 4 parámetros (err primero).
// Le llegan los errores que se lanzan en cualquier ruta o controlador.
// Aunque no usemos next, tiene que estar: sin los 4 parámetros Express no lo trata como manejador de errores.
const errorHandler = (err, req, res, next) => {
  // ID con formato inválido (por ejemplo /api/games/123): Mongoose no lo puede convertir a ObjectId.
  if (err.name === 'CastError') {
    return res.status(400).json({ message: 'ID inválido' });
  }

  // Datos que no cumplen las reglas del modelo de Mongoose.
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      message: 'Datos inválidos',
      errors: Object.values(err.errors).map((e) => e.message),
    });
  }

  // Valor repetido en un campo único (por ejemplo, un email ya registrado).
  if (err.code === 11000) {
    return res.status(409).json({ message: 'Ya existe un registro con ese valor' });
  }

  // El body no es un JSON válido (lo detecta express.json()).
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'El cuerpo de la petición no es un JSON válido' });
  }

  // Cualquier otro error: lo mostramos en la consola y respondemos 500 sin dar detalles internos.
  console.error(err);
  res.status(err.status || 500).json({ message: 'Error interno del servidor' });
};

export default errorHandler;
