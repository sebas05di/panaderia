'use strict';

let express = require('express');
let bodyParser = require('body-parser');
let mongoose = require('mongoose');
let cors = require('cors');

let application = express();

// IMPORTAR RUTAS (Aquí es donde unimos las carpetas)
let usuarios_rutas = require('./routes/users'); 

// CONEXIÓN A LA BASE DE DATOS
// Usamos 'panaderia' como nombre de la DB para que Mongo la cree automáticamente
mongoose.connect('mongodb://localhost:27017/panaderia')
    .then(() => {
        console.log("¡Conexión a MongoDB exitosa para la Panadería!");
    })
    .catch(err => console.log("Error al conectar a la DB:", err));

// CONFIGURACIÓN DE MIDDLEWARES
application.use(bodyParser.json()); // Entender los JSON que enviamos
application.use(bodyParser.urlencoded({ extended: true }));
application.use(cors()); // Permitir conexiones externas

// CARGAR RUTAS
application.use(usuarios_rutas);

module.exports = application;