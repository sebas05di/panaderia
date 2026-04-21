'use strict';

const Router = require('../core/router');
const usuariosCtrl = require('../controllers/usuarios');
const verificarToken = require('../middleware/verificarToken');
const soloAdmin = require('../middleware/soloAdmin');

const router = new Router();

router.post('/auth/login', usuariosCtrl.login);
router.get('/auth/perfil', verificarToken, usuariosCtrl.perfil);

router.post('/usuarios', verificarToken, soloAdmin, usuariosCtrl.crear);
router.get('/usuarios', verificarToken, soloAdmin, usuariosCtrl.listar);
router.put('/usuarios/:id', verificarToken, soloAdmin, usuariosCtrl.editar);
router.delete('/usuarios/:id', verificarToken, soloAdmin, usuariosCtrl.eliminar);

module.exports = router;
