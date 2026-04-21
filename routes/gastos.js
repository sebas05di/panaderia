'use strict';

const Router = require('../core/router');
const gastosCtrl = require('../controllers/gastos');
const verificarToken = require('../middleware/verificarToken');
const soloAdmin = require('../middleware/soloAdmin');

const router = new Router();

router.get('/gastos', verificarToken, gastosCtrl.listar);
router.post('/gastos', verificarToken, soloAdmin, gastosCtrl.crear);
router.put('/gastos/:id', verificarToken, soloAdmin, gastosCtrl.editar);
router.delete('/gastos/:id', verificarToken, soloAdmin, gastosCtrl.eliminar);

module.exports = router;
