'use strict';

let jwt = require('jwt-simple');
let moment = require('moment');
let secret = 'clave_secreta_panaderia'; 

// Esta función crea el "carnet" (token) del usuario
exports.createToken = function(user) {
    let payload = {
        sub: user._id,
        nombre: user.nombre,
        email: user.email,
        iat: moment().unix(),
        exp: moment().add(30, 'days').unix()
    };

    return jwt.encode(payload, secret);
};