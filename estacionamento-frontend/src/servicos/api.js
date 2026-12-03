import { getToken, logout } from '../seguranca/Autenticacao';

export const fetchApi = async (url, opcoes = {}) => {
    const resposta = await fetch(url, {
        ...opcoes,
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${getToken()}`,
            ...opcoes.headers
        }
    });
    if (resposta.status === 401) {
        logout();
        window.location.reload();
    }
    return resposta;
};
