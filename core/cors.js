'use strict';

function aplicarCors(req, res, opciones = {}) {
    const origen = opciones.origen || '*';
    const metodos = opciones.metodos || 'GET, POST, PUT, DELETE, PATCH, OPTIONS';
    const headers = opciones.headers || 'Content-Type, Authorization';

    res.setHeader('Access-Control-Allow-Origin', origen);
    res.setHeader('Access-Control-Allow-Methods', metodos);
    res.setHeader('Access-Control-Allow-Headers', headers);
    res.setHeader('Access-Control-Max-Age', '86400');

    if (req.method === 'OPTIONS') {
        res.statusCode = 204;
        res.end();
        return true;
    }
    return false;
}

module.exports = { aplicarCors };
