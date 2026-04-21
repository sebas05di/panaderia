'use strict';

const Router = require('../core/router');
const prepCtrl = require('../controllers/preparaciones');
const verificarToken = require('../middleware/verificarToken');
const soloAdmin = require('../middleware/soloAdmin');

const router = new Router();

router.get('/preparaciones', verificarToken, prepCtrl.listar);
router.get('/preparaciones/:id', verificarToken, prepCtrl.detalle);
router.post('/preparaciones', verificarToken, soloAdmin, prepCtrl.crear);
router.put('/preparaciones/:id', verificarToken, soloAdmin, prepCtrl.editar);
router.delete('/preparaciones/:id', verificarToken, soloAdmin, prepCtrl.eliminar);

module.exports = router;
