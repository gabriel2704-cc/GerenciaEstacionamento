require('dotenv-safe').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('./config');
const rotas = require('./routes/rotas');

const app = express();

app.set('trust proxy', 1);
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));

// Rota principal da API
app.get('/', (req, res) => {
    res.status(200).json({
        status: 'sucesso',
        mensagem: 'API do Gerenciamento de Estacionamento funcionando!',
        rotas: {
            vagas: '/vagas',
            veiculos: '/veiculos',
            permanencias: '/permanencias'
        }
    });
});

// Rotas do sistema
app.use(rotas);

// Inicialização do servidor
app.listen(process.env.PORT || 3001, () => {
    console.log('API do Gerenciamento de Estacionamento rodando...');
});
