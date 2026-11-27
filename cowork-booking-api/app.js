
const express = require('express');
const app = express();

// Permitir recibir datos JSON
app.use(express.json());

// Importar rutas de autenticación
const authRoutes = require('./routes/authRoutes');

// Conectar las rutas
app.use('/api/auth', authRoutes);

// Ruta principal
app.get('/', (req, res) => {
    res.json({
        mensaje: 'API de Reservas Cowork funcionando'
    });
});

module.exports = app;
