
const jwt = require('jsonwebtoken');

// VERIFICAR TOKEN JWT
const verificarToken = (req, res, next) => {

    const autorizacion = req.headers.authorization;

    if (!autorizacion || !autorizacion.startsWith('Bearer ')) {
        return res.status(401).json({
            mensaje: 'No se proporcionó un token'
        });
    }

    const token = autorizacion.split(' ')[1];

    try {
        const datos = jwt.verify(
            token,
            process.env.JWT_SECRET || 'clave_demo_cowork'
        );

        req.usuario = datos;
        next();

    } catch (error) {
        return res.status(401).json({
            mensaje: 'Token inválido o vencido'
        });
    }
};

// VERIFICAR ROL ADMIN
const soloAdmin = (req, res, next) => {

    if (req.usuario.rol !== 'ADMIN') {
        return res.status(403).json({
            mensaje: 'Acceso permitido solo para ADMIN'
        });
    }

    next();
};

module.exports = { verificarToken, soloAdmin };
   
