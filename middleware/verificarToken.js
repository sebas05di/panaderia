'use strict';

const { verificarJwt } = require('../helpers/auth');

module.exports = function verificarToken(req, res, next) {
    const header = req.headers.authorization || '';
    if (!header.startsWith('Bearer ')) {
        return res.status(401).send({ ok: false, mensaje: 'Token no proporcionado' });
    }
    const token = header.slice(7).trim();
    try {
        const decoded = verificarJwt(token);
        req.usuario = decoded;
        next();
    } catch (err) {
        return res.status(401).send({ ok: false, mensaje: 'Token inválido o expirado' });
    }
};
