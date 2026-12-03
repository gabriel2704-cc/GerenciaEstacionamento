const { Router } = require('express');

const { getVagas, addVaga, updateVaga, deleteVaga, getVagaPorId } = require('../controllers/vagaController');
const { verificaJWT, verificaAdmin } = require('../controllers/segurancaController');

const rotasVagas = new Router();

rotasVagas.route('/vagas')
    .get(verificaJWT, getVagas)
    .post(verificaJWT, addVaga)
    .put(verificaJWT, updateVaga);

rotasVagas.route('/vagas/:id')
    .get(verificaJWT, getVagaPorId)
    .delete(verificaJWT, verificaAdmin, deleteVaga);

module.exports = { rotasVagas };
