const bcrypt = require('bcryptjs');
const Usuario = require('../entities/usuario');

const autenticaUsuarioDB = async ({ email, senha }) => {
    const usuario = await Usuario.query().findById(email);
    if (!usuario || !bcrypt.compareSync(senha || '', usuario.senha)) {
        throw 'Usuário ou senha inválidos';
    }
    return { email: usuario.email, tipo: usuario.tipo, telefone: usuario.telefone, nome: usuario.nome };
};

const cadastraUsuarioDB = async (body) => {
    const nome = (body.nome || '').trim();
    const email = (body.email || '').trim().toLowerCase();
    const telefone = (body.telefone || '').trim();
    const senha = body.senha || '';
    if (!nome || !email || !telefone || !senha) {
        throw 'Informe nome, email, telefone e senha';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        throw 'Informe um e-mail válido';
    }
    if (senha.length < 6) {
        throw 'A senha deve ter no mínimo 6 caracteres';
    }
    const existe = await Usuario.query().findById(email);
    if (existe) {
        throw 'Já existe um usuário com este e-mail';
    }
    const hash = bcrypt.hashSync(senha, 10);
    const usuario = await Usuario.query().insert({ email, senha: hash, tipo: 'U', telefone, nome });
    return { email: usuario.email, tipo: usuario.tipo, telefone: usuario.telefone, nome: usuario.nome };
};

const getUsuarioDB = async (email) => {
    const usuario = await Usuario.query().findById(email);
    if (!usuario) {
        throw 'Usuário não encontrado';
    }
    return { email: usuario.email, tipo: usuario.tipo, telefone: usuario.telefone, nome: usuario.nome };
};

const updateUsuarioDB = async (email, body) => {
    const atual = await Usuario.query().findById(email);
    if (!atual) {
        throw 'Usuário não encontrado';
    }
    const nome = (body.nome || '').trim();
    const telefone = (body.telefone || '').trim();
    const senha = body.senha || '';
    if (!nome || !telefone) {
        throw 'Informe nome e telefone';
    }
    const dados = { nome, telefone };
    if (senha) {
        if (senha.length < 6) {
            throw 'A senha deve ter no mínimo 6 caracteres';
        }
        dados.senha = bcrypt.hashSync(senha, 10);
    }
    const usuario = await Usuario.query().patchAndFetchById(email, dados);
    return { email: usuario.email, tipo: usuario.tipo, telefone: usuario.telefone, nome: usuario.nome };
};

module.exports = {
    autenticaUsuarioDB,
    cadastraUsuarioDB,
    getUsuarioDB,
    updateUsuarioDB
};
