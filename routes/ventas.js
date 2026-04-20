'use strict';

const express = require('express');
const router = express.Router();
const ventasCtrl = require('../controllers/ventas');
const verificarToken = require('../middleware/verificarToken');
const soloAdmin = require('../middleware/soloAdmin');

router.get('/ventas', verificarToken, ventasCtrl.listar);
router.post('/ventas', verificarToken, soloAdmin, ventasCtrl.crear);
router.put('/ventas/:id', verificarToken, soloAdmin, ventasCtrl.editar);
router.delete('/ventas/:id', verificarToken, soloAdmin, ventasCtrl.eliminar);

module.exports = router;
