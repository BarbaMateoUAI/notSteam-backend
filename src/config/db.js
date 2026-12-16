// Conexión a la base de datos de MongoDB Atlas con Mongoose.
import mongoose from 'mongoose';

// Función asíncrona: espera a que Mongoose se conecte usando el string del .env.
// Si falla, muestra el motivo y corta el proceso, porque la API no sirve sin base de datos.
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB conectado: base "${conn.connection.name}"`);
  } catch (error) {
    console.error('Error al conectar con MongoDB:', error.message);
    process.exit(1);
  }
};

export default connectDB;
