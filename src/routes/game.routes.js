// Rutas de juegos: la pública de activos y las privadas del CRUD.
import { Router } from 'express';
import {
  getActiveGames,
  getAllGames,
  createGame,
  updateGame,
  updateGameStatus,
  deleteGame,
} from '../controllers/game.controller.js';
import auth from '../middlewares/auth.js';
import validate from '../middlewares/validate.js';
import { gameSchema, statusSchema } from '../validations/game.validation.js';

const router = Router();

// Estas rutas se montan en /api/games (ver app.js), así que '/' es /api/games.

// Pública
router.get('/', getActiveGames);

// Privadas: primero auth comprueba el token; si no es válido, la petición no sigue.
router.get('/all', auth, getAllGames);
router.post('/', auth, validate(gameSchema), createGame);
router.put('/:id', auth, validate(gameSchema), updateGame);
router.patch('/:id/status', auth, validate(statusSchema), updateGameStatus);
router.delete('/:id', auth, deleteGame);

export default router;
