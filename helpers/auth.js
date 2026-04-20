'use strict';

const jwt = require('jsonwebtoken');

function firmarToken(usuario) {
    const payload = {
        id: usuario._id,
        correo: usuario.correo,
        rol: usuario.rol
    };
    return jwt.sign(payload, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN || '8h'
    });
}

function verificarJwt(token) {
    return jwt.verify(token, process.env.JWT_SECRET);
}

module.exports = { firmarToken, verificarJwt };
