// Controladores del CRUD de juegos (listar, crear, editar, baja lógica y baja física).
import Game from '../models/Game.js';

// Opciones para las actualizaciones:
// returnDocument: 'after' → devuelve el juego ya modificado (no el de antes).
// runValidators: true → aplica las reglas del modelo también al actualizar.
const updateOptions = { returnDocument: 'after', runValidators: true };

// GET /api/games → catálogo público: solo los juegos activos, los más nuevos primero.
export const getActiveGames = async (req, res) => {
  const games = await Game.find({ activo: true }).sort({ createdAt: -1 });
  res.json(games);
};

// GET /api/games/all → panel privado: todos los juegos, activos e inactivos.
export const getAllGames = async (req, res) => {
  const games = await Game.find().sort({ createdAt: -1 });
  res.json(games);
};

// POST /api/games → crea un juego con los datos ya validados por Joi.
export const createGame = async (req, res) => {
  const game = await Game.create(req.body);
  res.status(201).json(game); // 201 = Created
};

// PUT /api/games/:id → reemplaza los datos de un juego.
export const updateGame = async (req, res) => {
  const game = await Game.findByIdAndUpdate(req.params.id, req.body, updateOptions);

  if (!game) {
    return res.status(404).json({ message: 'Juego no encontrado' });
  }
  res.json(game);
};

// PATCH /api/games/:id/status → baja lógica: solo cambia el campo activo.
export const updateGameStatus = async (req, res) => {
  const game = await Game.findByIdAndUpdate(
    req.params.id,
    { activo: req.body.activo },
    updateOptions
  );

  if (!game) {
    return res.status(404).json({ message: 'Juego no encontrado' });
  }
  res.json(game);
};

// DELETE /api/games/:id → baja física: borra el juego de la base.
export const deleteGame = async (req, res) => {
  const game = await Game.findByIdAndDelete(req.params.id);

  if (!game) {
    return res.status(404).json({ message: 'Juego no encontrado' });
  }
  res.json({ message: 'Juego eliminado', id: game._id });
};
