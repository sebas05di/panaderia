'use strict';

require('dotenv').config();

const express = require('express');
const cors = require('cors');

const application = express();

// Middlewares
application.use(express.json());
application.use(express.urlencoded({ extended: true }));
application.use(cors());

// Rutas
const authRoutes = require('./routes/auth');
const ventasRoutes = require('./routes/ventas');
const gastosRoutes = require('./routes/gastos');
const preparacionesRoutes = require('./routes/preparaciones');
const stockRoutes = require('./routes/stock');

application.use('/api', authRoutes);
application.use('/api', ventasRoutes);
application.use('/api', gastosRoutes);
application.use('/api', preparacionesRoutes);
application.use('/api', stockRoutes);

// 404
application.use((req, res) => {
    res.status(404).send({ ok: false, mensaje: 'Ruta no encontrada' });
});

module.exports = application;
