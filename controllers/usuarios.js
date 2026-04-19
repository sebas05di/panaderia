'use strict';

let Usuario = require('../models/usuarios');
let bcrypt = require('bcryptjs');

function prueba(req, res) {
    res.status(200).send({
        message: 'Hola, soy el controlador de usuarios de la Panadería'
    });
}

module.exports = {
    prueba
};