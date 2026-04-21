'use strict';

const mongoose = require('mongoose');
const env = require('./env');
const logger = require('../core/logger');

async function conectar() {
    try {
        await mongoose.connect(env.mongoUri);
        logger.info('Conexión a MongoDB establecida');
    } catch (err) {
        logger.error('Fallo al conectar a MongoDB', err);
        process.exit(1);
    }
}

async function desconectar() {
    await mongoose.disconnect();
    logger.info('MongoDB desconectado');
}

module.exports = { conectar, desconectar };
