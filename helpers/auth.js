'use strict';

const jwt = require('jsonwebtoken');
const env = require('../config/env');

function firmarToken(usuario) {
    const payload = {
        id: usuario._id,
        correo: usuario.correo,
        rol: usuario.rol
    };
    return jwt.sign(payload, env.jwtSecret, {
        expiresIn: env.jwtExpiraEn
    });
}

function verificarJwt(token) {
    return jwt.verify(token, env.jwtSecret);
}

module.exports = { firmarToken, verificarJwt };
