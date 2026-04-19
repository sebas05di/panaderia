'use strict';

let application = require('./application'); // Traemos la configuración

let port = 4000; // El puerto donde correrá tu API

application.listen(port, () => {
    console.log(`Servidor de la Panadería corriendo en: http://localhost:${port}`);
});