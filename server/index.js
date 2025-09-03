import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';

// Cargar variables de entorno
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Ruta de prueba mejorada
app.get('/api/test', (req, res) => {
  res.json({ 
    status: 'success',
    message: '¡Backend funcionando correctamente!',
    timestamp: new Date().toISOString()
  });
});

// Ruta raíz
app.get('/', (req, res) => {
  res.send('<h1>¡Backend de MiniIman funcionando correctamente! 🚀</h1>');
});

// Manejador de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    status: 'error',
    message: '¡Algo salió mal en el servidor!',
    error: process.env.NODE_ENV === 'development' ? err.message : {}
  });
});

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`
  =============================================
  🚀 Servidor backend funcionando en el puerto ${PORT}
  🌐 http://localhost:${PORT}
  🔍 Prueba la ruta: http://localhost:${PORT}/api/test
  =============================================
  `);
});
