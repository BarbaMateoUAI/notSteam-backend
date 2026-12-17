// Middleware que verifica el JWT y protege las rutas privadas.
import jwt from 'jsonwebtoken';

// El frontend manda el token en el header: Authorization: Bearer <token>
const auth = (req, res, next) => {
  const header = req.headers.authorization;

  // Si no hay header o no empieza con "Bearer ", no hay sesión.
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'No autorizado: falta el token' });
  }

  // Nos quedamos solo con el token (lo que viene después de "Bearer ").
  const token = header.split(' ')[1];

  try {
    // verify comprueba la firma con JWT_SECRET y que no esté vencido.
    // Si todo está bien, devuelve el payload que guardamos al crearlo: { id, iat, exp }.
    const payload = jwt.verify(token, process.env.JWT_SECRET);

    // Dejamos el id del usuario en la petición por si algún controlador lo necesita.
    req.userId = payload.id;
    next();
  } catch (error) {
    // El token venció (TokenExpiredError) o fue modificado / es falso (JsonWebTokenError).
    const message =
      error.name === 'TokenExpiredError'
        ? 'La sesión expiró, volvé a iniciar sesión'
        : 'Token inválido';
    return res.status(401).json({ message });
  }
};

export default auth;
