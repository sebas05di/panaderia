'use strict';

const env = require('./config/env');
const db = require('./config/database');
const { crearServidor } = require('./server');
const logger = require('./core/logger');

async function iniciar() {
    await db.conectar();

    const servidor = crearServidor();
    servidor.listen(env.puerto, () => {
        logger.info(`Servidor de la Panadería corriendo en: http://localhost:${env.puerto}`);
    });

    const apagar = async (senal) => {
        logger.info(`Señal ${senal} recibida. Cerrando servidor...`);
        servidor.close(async () => {
            await db.desconectar();
            process.exit(0);
        });
        setTimeout(() => process.exit(1), 10000).unref();
    };

    process.on('SIGINT', () => apagar('SIGINT'));
    process.on('SIGTERM', () => apagar('SIGTERM'));
    process.on('unhandledRejection', (err) => logger.error('Unhandled rejection', err));
    process.on('uncaughtException', (err) => {
        logger.error('Uncaught exception', err);
        process.exit(1);
    });
}

iniciar();
