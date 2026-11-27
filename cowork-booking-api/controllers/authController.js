const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// REGISTRAR USUARIO
const registrar = async (req, res) => {
    const { nombre, email, password } = req.body;

    try {
        const [usuarios] = await db.execute(
            'SELECT id FROM usuarios WHERE email = ?',
            [email]
        );

        if (usuarios.length > 0) {
            return res.status(400).json({
                mensaje: 'El correo ya existe'
            });
        }

        const password_hash = await bcrypt.hash(password, 10);

        await db.execute(
            'INSERT INTO usuarios (nombre, email, password_hash, rol) VALUES (?, ?, ?, ?)',
            [nombre, email, password_hash, 'CLIENTE']
        );

        res.status(201).json({
            mensaje: 'Usuario registrado correctamente'
        });

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al registrar usuario'
        });
    }
};

// INICIAR SESIÓN
const login = async (req, res) => {
    const { email, password } = req.body;

    try {
        const [usuarios] = await db.execute(
            'SELECT * FROM usuarios WHERE email = ?',
            [email]
        );

        if (usuarios.length === 0) {
            return res.status(401).json({
                mensaje: 'Datos incorrectos'
            });
        }

        const usuario = usuarios[0];

        const correcto = await bcrypt.compare(
            password,
            usuario.password_hash
        );

        if (!correcto) {
            return res.status(401).json({
                mensaje: 'Datos incorrectos'
            });
        }

        const token = jwt.sign(
            {
                id: usuario.id,
                rol: usuario.rol
            },
            process.env.JWT_SECRET || 'clave_demo_cowork',
            { expiresIn: '1h' }
        );

        res.json({
            mensaje: 'Inicio de sesión correcto',
            token: token,
            rol: usuario.rol
        });

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al iniciar sesión'
        });
    }
};

module.exports = { registrar, login };
