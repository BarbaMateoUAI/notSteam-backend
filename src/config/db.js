// Conexión a la base de datos de MongoDB Atlas con Mongoose.
import mongoose from 'mongoose';

// Guardamos la conexión en curso para no abrir una nueva en cada petición.
// En Vercel la misma instancia atiende muchas peticiones (incluso al mismo tiempo):
// todas esperan esta misma promesa en lugar de conectarse cada una por su cuenta.
let conexion = null;

const connectDB = async () => {
  if (!conexion) {
    conexion = mongoose
      .connect(process.env.MONGODB_URI)
      .then((conn) => {
        console.log(`MongoDB conectado: base "${conn.connection.name}"`);
      })
      .catch((error) => {
        // Si falla, la olvidamos para que la próxima petición vuelva a intentar.
        conexion = null;
        throw error;
      });
  }
  await conexion;
};

export default connectDB;
