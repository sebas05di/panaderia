'use strict';

const express = require('express');
const router = express.Router();
const usuariosCtrl = require('../controllers/usuarios');
const verificarToken = require('../middleware/verificarToken');
const soloAdmin = require('../middleware/soloAdmin');

// Público
router.post('/auth/login', usuariosCtrl.login);

// Perfil autenticado
router.get('/auth/perfil', verificarToken, usuariosCtrl.perfil);

// Gestión de usuarios (solo admin)
router.post('/usuarios', verificarToken, soloAdmin, usuariosCtrl.crear);
router.get('/usuarios', verificarToken, soloAdmin, usuariosCtrl.listar);
router.put('/usuarios/:id', verificarToken, soloAdmin, usuariosCtrl.editar);
router.delete('/usuarios/:id', verificarToken, soloAdmin, usuariosCtrl.eliminar);

module.exports = router;
