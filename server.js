'use strict';

const http = require('http');
const { URL } = require('url');

const Router = require('./core/router');
const { parsearCuerpo } = require('./core/request');
const { ampliarRespuesta } = require('./core/response');
const { aplicarCors } = require('./core/cors');
const { ejecutarCadena } = require('./core/middleware');
const logger = require('./core/logger');

const rutasAuth = require('./routes/auth');
const rutasVentas = require('./routes/ventas');
const rutasGastos = require('./routes/gastos');
const rutasPreparaciones = require('./routes/preparaciones');
const rutasStock = require('./routes/stock');

const router = new Router();
router.montar('/api', rutasAuth);
router.montar('/api', rutasVentas);
router.montar('/api', rutasGastos);
router.montar('/api', rutasPreparaciones);
router.montar('/api', rutasStock);

function enviarError(res, status, mensaje, detalles) {
    if (res.headersSent) return;
    res.statusCode = status;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    const cuerpo = { ok: false, mensaje };
    if (detalles) cuerpo.error = detalles;
    res.end(JSON.stringify(cuerpo));
}

async function manejarPeticion(req, res) {
    const inicio = Date.now();
    ampliarRespuesta(res);

    res.on('finish', () => logger.registrarPeticion(req, res, inicio));

    if (aplicarCors(req, res)) return;

    let url;
    try {
        url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    } catch (e) {
        return enviarError(res, 400, 'URL inválida');
    }

    req.query = Object.fromEntries(url.searchParams);

    const pathname = url.pathname.replace(/\/+$/g, '') || '/';
    const coincidencia = router.resolver(req.method, pathname);

    if (!coincidencia) {
        return enviarError(res, 404, 'Ruta no encontrada');
    }

    req.params = coincidencia.params;

    try {
        req.body = await parsearCuerpo(req);
    } catch (err) {
        return enviarError(res, err.status || 400, err.message || 'Cuerpo inválido');
    }

    try {
        await ejecutarCadena(coincidencia.handlers, req, res);
        if (!res.writableEnded) {
            enviarError(res, 404, 'Respuesta no emitida por el handler');
        }
    } catch (err) {
        logger.error('Error no controlado en handler', err);
        enviarError(res, err.status || 500, err.message || 'Error interno del servidor');
    }
}

function crearServidor() {
    return http.createServer((req, res) => {
        manejarPeticion(req, res).catch((err) => {
            logger.error('Error fatal', err);
            enviarError(res, 500, 'Error interno del servidor');
        });
    });
}

module.exports = { crearServidor, router };
