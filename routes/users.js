'use strict';

let express = require('express');
let api = express.Router();

// Ruta de prueba temporal
api.get('/prueba', (req, res) => {
    res.status(200).send({ message: 'Ruta funcionando' });
});

module.exports = api;