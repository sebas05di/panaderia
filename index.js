'use strict';

require('dotenv').config();

const mongoose = require('mongoose');
const application = require('./application');

const port = process.env.PORT || 3000;
const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/panaderia';

mongoose.connect(mongoUri)
    .then(() => {
        console.log('¡Conexión a MongoDB exitosa para la Panadería!');
        application.listen(port, () => {
            console.log(`Servidor de la Panadería corriendo en: http://localhost:${port}`);
        });
    })
    .catch(err => {
        console.error('Error al conectar a la DB:', err);
        process.exit(1);
    });
