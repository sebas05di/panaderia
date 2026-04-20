'use strict';

module.exports = function soloAdmin(req, res, next) {
    if (!req.usuario || req.usuario.rol !== 'admin') {
        return res.status(403).send({ ok: false, mensaje: 'Acceso restringido: solo administradores' });
    }
    next();
};
