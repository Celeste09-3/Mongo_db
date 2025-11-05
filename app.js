const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Conexión a MongoDB
mongoose.connect(process.env.MONGODB_URI)
.then(() => {
  console.log(' Conectado a MongoDB');
  console.log(` Base de datos: ${mongoose.connection.db.databaseName}`);
})
.catch(err => console.error(' Error conectando a MongoDB:', err));

// Rutas API
app.use('/api/usuarios', require('./routes/usuarios'));

// Ruta para servir el frontend
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

// Ruta de prueba de API
app.get('/api', (req, res) => {
  res.json({ 
    message: 'API CRUD MongoDB funcionando!',
    version: '1.0.0',
    endpoints: {
      usuarios: '/api/usuarios'
    }
  });
});

// Manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    success: false, 
    message: 'Error interno del servidor' 
  });
});

// Ruta no encontrada
app.use((req, res) => {
  res.status(404).json({ 
    success: false, 
    message: 'Ruta no encontrada' 
  });
});

app.listen(PORT, () => {
  console.log(` Servidor corriendo en http://localhost:${PORT}`);
  console.log(` MongoDB URI: ${process.env.MONGODB_URI}`);
  console.log(` Entorno: ${process.env.NODE_ENV || 'development'}`);
});