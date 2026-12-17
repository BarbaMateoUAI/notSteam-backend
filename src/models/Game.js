// Modelo de Mongoose para los juegos del catálogo.
import mongoose from 'mongoose';

// El esquema define qué campos tiene un juego y qué reglas cumple cada uno.
// Es la última barrera antes de guardar: aunque Joi ya validó, Mongoose vuelve a controlar.
const gameSchema = new mongoose.Schema(
  {
    titulo: {
      type: String,
      required: true,
      trim: true, // saca los espacios del principio y del final
      minlength: 2,
      maxlength: 80,
    },
    descripcion: {
      type: String,
      required: true,
      trim: true,
      minlength: 10,
      maxlength: 500,
    },
    genero: {
      type: String,
      required: true,
      trim: true,
    },
    plataforma: {
      type: String,
      required: true,
      trim: true,
    },
    precio: {
      type: Number,
      required: true,
      min: 0,
    },
    descuento: {
      type: Number,
      default: 0,
      min: 0,
      max: 90,
    },
    imagen: {
      type: String,
      required: true,
      trim: true,
    },
    // true = visible en el catálogo público; false = dado de baja (baja lógica).
    activo: {
      type: Boolean,
      default: true,
    },
  },
  {
    // Agrega solos los campos createdAt y updatedAt.
    timestamps: true,
  }
);

// El modelo "Game" se guarda en la colección "games" de MongoDB.
const Game = mongoose.model('Game', gameSchema);

export default Game;
