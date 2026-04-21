'use strict';

function registrarPeticion(req, res, inicio) {
    const duracion = Date.now() - inicio;
    const metodo = req.method.padEnd(6);
    const estado = res.statusCode;
    const color = estado >= 500 ? '\x1b[31m' : estado >= 400 ? '\x1b[33m' : '\x1b[32m';
    const reset = '\x1b[0m';
    console.log(`${color}${estado}${reset} ${metodo} ${req.url} — ${duracion}ms`);
}

function error(mensaje, err) {
    console.error(`\x1b[31m[ERROR]\x1b[0m ${mensaje}`, err ? err.message || err : '');
}

function info(mensaje) {
    console.log(`\x1b[36m[INFO]\x1b[0m ${mensaje}`);
}

module.exports = { registrarPeticion, error, info };
