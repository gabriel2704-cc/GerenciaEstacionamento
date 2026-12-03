const { Router } = require('express');

const { getPermanencias, addPermanencia, updatePermanencia, deletePermanencia, getPermanenciaPorId } = require('../controllers/permanenciaController');
const { verificaJWT, verificaAdmin } = require('../controllers/segurancaController');

const rotasPermanencias = new Router();

rotasPermanencias.route('/permanencias')
    .get(verificaJWT, getPermanencias)
    .post(verificaJWT, addPermanencia)
    .put(verificaJWT, updatePermanencia);

rotasPermanencias.route('/permanencias/:id')
    .get(verificaJWT, getPermanenciaPorId)
    .delete(verificaJWT, verificaAdmin, deletePermanencia);

module.exports = { rotasPermanencias };
