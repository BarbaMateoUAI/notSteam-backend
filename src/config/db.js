// Conexión a la base de datos de MongoDB Atlas con Mongoose.
import mongoose from 'mongoose';

// Promesa de la conexión que se está abriendo en este momento (si hay una).
// En Vercel la misma instancia atiende varias peticiones a la vez: si llegan juntas
// mientras se conecta, todas esperan esta misma promesa en lugar de abrir una conexión cada una.
let conectando = null;

const connectDB = async () => {
  // readyState 1 = conectado. Lo revisamos en cada petición porque, en Vercel,
  // la conexión se puede cortar entre una petición y otra.
  if (mongoose.connection.readyState === 1) {
    return;
  }

  if (!conectando) {
    conectando = mongoose
      .connect(process.env.MONGODB_URI)
      .then((conn) => {
        console.log(`MongoDB conectado: base "${conn.connection.name}"`);
      })
      .finally(() => {
        // Terminó (bien o mal): la próxima vez se vuelve a mirar readyState.
        conectando = null;
      });
  }
  await conectando;
};

export default connectDB;
