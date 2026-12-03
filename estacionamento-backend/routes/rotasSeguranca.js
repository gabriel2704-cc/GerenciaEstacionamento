const { Router } = require('express');
const rateLimit = require('express-rate-limit');
const {
    login,
    cadastro,
    getMeusDados,
    updateMeusDados,
    verificaJWT
} = require('../controllers/segurancaController');

const rotasSeguranca = new Router();
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 10, message: { auth: false, status: 'error', message: 'Muitas tentativas. Tente novamente mais tarde.' } });

rotasSeguranca.post('/login', limiter, login);
rotasSeguranca.post('/usuarios', cadastro);
rotasSeguranca.get('/usuarios/me', verificaJWT, getMeusDados);
rotasSeguranca.put('/usuarios/me', verificaJWT, updateMeusDados);

module.exports = { rotasSeguranca };
