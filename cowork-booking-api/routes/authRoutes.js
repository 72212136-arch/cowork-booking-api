
const express = require('express');
const router = express.Router();

const { registrar, login } = require('../controllers/authController');

const {
    verificarToken,
    soloAdmin
} = require('../middlewares/verificarToken');

// Ruta para registrar usuarios
router.post('/registrar', registrar);

// Ruta para iniciar sesión
router.post('/login', login);

// Ruta protegida para ADMIN
router.get('/admin', verificarToken, soloAdmin, (req, res) => {
    res.json({
        mensaje: 'Bienvenido administrador'
    });
});

module.exports = router;
