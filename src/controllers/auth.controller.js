// Controladores de registro y login de usuarios.
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

// Crea un token JWT firmado con la clave secreta del .env.
// Adentro guarda el id del usuario y vence en 1 día.
const generateToken = (userId) =>
  jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '1d' });

// Arma la respuesta que recibe el frontend: el token y los datos públicos del usuario.
// La contraseña (aunque esté hasheada) nunca sale del servidor.
const authResponse = (user) => ({
  token: generateToken(user._id),
  user: { id: user._id, nombre: user.nombre, email: user.email },
});

// POST /api/auth/register
export const register = async (req, res) => {
  const { nombre, email, password } = req.body;

  // Revisamos antes si el email ya existe, para responder un mensaje claro.
  const exists = await User.findOne({ email });
  if (exists) {
    return res.status(409).json({ message: 'El email ya está registrado' });
  }

  // Hasheamos la contraseña. El 10 es el "costo": cuántas vueltas hace el algoritmo.
  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({ nombre, email, password: hashedPassword });

  // Devolvemos el token para que el usuario quede logueado apenas se registra.
  res.status(201).json(authResponse(user));
};

// POST /api/auth/login
export const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  // bcrypt.compare hashea la contraseña recibida y la compara con el hash guardado.
  const passwordOk = user && (await bcrypt.compare(password, user.password));

  // Mismo mensaje si no existe el email o si la contraseña está mal:
  // así no le damos pistas a alguien que intenta adivinar cuentas.
  if (!passwordOk) {
    return res.status(401).json({ message: 'Email o contraseña incorrectos' });
  }

  res.json(authResponse(user));
};
