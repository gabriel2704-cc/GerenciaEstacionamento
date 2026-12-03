const { Router } = require('express');

const { getVeiculos, addVeiculo, updateVeiculo, deleteVeiculo, getVeiculoPorId } = require('../controllers/veiculoController');
const { verificaJWT, verificaAdmin } = require('../controllers/segurancaController');

const rotasVeiculos = new Router();

rotasVeiculos.route('/veiculos')
    .get(verificaJWT, getVeiculos)
    .post(verificaJWT, addVeiculo)
    .put(verificaJWT, updateVeiculo);

rotasVeiculos.route('/veiculos/:id')
    .get(verificaJWT, getVeiculoPorId)
    .delete(verificaJWT, verificaAdmin, deleteVeiculo);

module.exports = { rotasVeiculos };
