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
import validate from '../middlewares/validate.js';
import { gameSchema, statusSchema } from '../validations/game.validation.js';

const router = Router();

// Estas rutas se montan en /api/games (ver app.js), así que '/' es /api/games.

// Pública
router.get('/', getActiveGames);

// Privadas
router.get('/all', getAllGames);
router.post('/', validate(gameSchema), createGame);
router.put('/:id', validate(gameSchema), updateGame);
router.patch('/:id/status', validate(statusSchema), updateGameStatus);
router.delete('/:id', deleteGame);

export default router;
