// Punto de entrada: conecta la base de datos y levanta el servidor.
import app from './app.js';
import connectDB from './config/db.js';

// Si no hay PORT en el .env, usa el 3000.
const PORT = process.env.PORT || 3000;

// Primero se conecta a la base y recién después empieza a recibir peticiones.
await connectDB();

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
