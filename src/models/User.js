// Modelo de Mongoose para los usuarios.
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 50,
    },
    email: {
      type: String,
      required: true,
      unique: true, // MongoDB no deja guardar dos usuarios con el mismo email
      trim: true,
      lowercase: true, // "Ana@Mail.com" y "ana@mail.com" cuentan como el mismo email
    },
    // Nunca se guarda la contraseña real: acá va el hash que genera bcryptjs.
    password: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model('User', userSchema);

export default User;
