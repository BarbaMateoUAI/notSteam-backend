// Configuración de la app de Express: middlewares, rutas y manejo de errores.
// Carga las variables del archivo .env en process.env (tiene que ir antes que todo).
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import gameRoutes from './routes/game.routes.js';

const app = express();

// CORS: solo acepta peticiones que vengan del frontend (CLIENT_URL).
app.use(cors({ origin: process.env.CLIENT_URL }));

// Convierte el body de las peticiones que llegan en JSON a un objeto (req.body).
app.use(express.json());

// Ruta de prueba para comprobar que la API responde.
app.get('/', (req, res) => {
  res.json({ message: 'API de notSteam funcionando' });
});

// Todas las rutas de game.routes.js quedan debajo de /api/games.
app.use('/api/games', gameRoutes);

// Más adelante acá se suman las rutas de /api/auth y el manejo de errores.

export default app;
