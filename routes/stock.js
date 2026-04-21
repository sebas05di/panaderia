'use strict';

const Router = require('../core/router');
const stockCtrl = require('../controllers/stock');
const verificarToken = require('../middleware/verificarToken');
const soloAdmin = require('../middleware/soloAdmin');

const router = new Router();

router.get('/stock', verificarToken, stockCtrl.listar);
router.get('/stock/:id', verificarToken, stockCtrl.detalle);
router.post('/stock', verificarToken, soloAdmin, stockCtrl.crear);
router.put('/stock/:id', verificarToken, soloAdmin, stockCtrl.editar);
router.delete('/stock/:id', verificarToken, soloAdmin, stockCtrl.eliminar);

module.exports = router;
