// Punto de entrada en local: conecta la base de datos y levanta el servidor.
// (En Vercel no se usa este archivo: Vercel ejecuta directamente la app de app.js).
import app from './app.js';
import connectDB from './config/db.js';

// Si no hay PORT en el .env, usa el 3000.
const PORT = process.env.PORT || 3000;

// Primero se conecta a la base y recién después empieza a recibir peticiones.
// Si no se puede conectar, cortamos el proceso: la API no sirve sin base de datos.
try {
  await connectDB();
} catch (error) {
  console.error('Error al conectar con MongoDB:', error.message);
  process.exit(1);
}

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
