'use strict';

require('dotenv').config();

const requeridas = ['JWT_SECRET', 'MONGODB_URI'];
const faltantes = requeridas.filter((k) => !process.env[k]);

if (faltantes.length) {
    console.error(`\x1b[31m[ERROR]\x1b[0m Variables de entorno faltantes: ${faltantes.join(', ')}`);
    console.error('Revisa tu archivo .env en la raíz del proyecto.');
    process.exit(1);
}

module.exports = {
    puerto: parseInt(process.env.PORT, 10) || 3000,
    mongoUri: process.env.MONGODB_URI,
    jwtSecret: process.env.JWT_SECRET,
    jwtExpiraEn: process.env.JWT_EXPIRES_IN || '8h',
    entorno: process.env.NODE_ENV || 'development'
};
