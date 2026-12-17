// Configuración de la app de Express: middlewares, rutas y manejo de errores.
// Carga las variables del archivo .env en process.env (tiene que ir antes que todo).
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.routes.js';
import gameRoutes from './routes/game.routes.js';
import errorHandler from './middlewares/errorHandler.js';
import connectDB from './config/db.js';

const app = express();

// CORS: solo acepta peticiones que vengan del frontend (CLIENT_URL).
app.use(cors({ origin: process.env.CLIENT_URL }));

// Convierte el body de las peticiones que llegan en JSON a un objeto (req.body).
app.use(express.json());

// Antes de cualquier ruta, nos aseguramos de que la base esté conectada.
// En local ya se conectó en server.js, así que esto no hace nada nuevo;
// en Vercel (que no usa server.js) es lo que abre la conexión la primera vez.
app.use(async (req, res, next) => {
  await connectDB();
  next();
});

// Ruta de prueba para comprobar que la API responde.
app.get('/', (req, res) => {
  res.json({ message: 'API de notSteam funcionando' });
});

// Cada grupo de rutas queda debajo de su prefijo.
app.use('/api/auth', authRoutes);
app.use('/api/games', gameRoutes);

// Si ninguna ruta anterior respondió, la URL no existe: 404 en JSON.
app.use((req, res) => {
  res.status(404).json({ message: 'Ruta no encontrada' });
});

// El manejador de errores va siempre al final, después de todas las rutas.
app.use(errorHandler);

export default app;
