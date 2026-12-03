const jwt = require('jsonwebtoken');
const {
    autenticaUsuarioDB,
    cadastraUsuarioDB,
    getUsuarioDB,
    updateUsuarioDB
} = require('../usecases/segurancaUseCases');

const login = async (request, response) => {
    await autenticaUsuarioDB(request.body)
        .then(usuario => {
            const token = jwt.sign({ usuario }, process.env.SECRET, { expiresIn: '1h' });
            response.status(200).json({ auth: true, token });
        })
        .catch(err => response.status(401).json({ auth: false, status: 'error', message: err }));
};

const verificaJWT = (req, res, next) => {
    const bruto = req.headers['authorization'] || '';
    const token = bruto.replace(/^Bearer\s+/i, '');
    if (!token) return res.status(401).json({ auth: false, status: 'error', message: 'Nenhum token recebido.' });
    jwt.verify(token, process.env.SECRET, async (err, dec) => {
        if (err) return res.status(401).json({ auth: false, status: 'error', message: 'Token inválido ou expirado.' });
        try {
            const usuario = await getUsuarioDB(dec.usuario.email);
            req.usuario = usuario;
            next();
        } catch {
            return res.status(401).json({ auth: false, status: 'error', message: 'Usuário não encontrado.' });
        }
    });
};

const verificaAdmin = (req, res, next) =>
    req.usuario?.tipo === 'A' ? next()
        : res.status(403).json({ status: 'error', message: 'Apenas administradores podem remover registros.' });

const cadastro = async (request, response) => {
    await cadastraUsuarioDB(request.body)
        .then(usuario => response.status(200).json({ status: 'success', message: 'Usuário cadastrado', objeto: usuario }))
        .catch(err => response.status(400).json({ status: 'error', message: err }));
};

const getMeusDados = async (request, response) => {
    await getUsuarioDB(request.usuario.email)
        .then(usuario => response.status(200).json(usuario))
        .catch(err => response.status(400).json({ status: 'error', message: err }));
};

const updateMeusDados = async (request, response) => {
    await updateUsuarioDB(request.usuario.email, request.body)
        .then(usuario => {
            const token = jwt.sign({ usuario }, process.env.SECRET, { expiresIn: '1h' });
            response.status(200).json({ status: 'success', message: 'Dados atualizados', objeto: usuario, token });
        })
        .catch(err => response.status(400).json({ status: 'error', message: err }));
};

module.exports = {
    login,
    verificaJWT,
    verificaAdmin,
    cadastro,
    getMeusDados,
    updateMeusDados
};
