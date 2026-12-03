import { jwtDecode } from 'jwt-decode';

const CHAVE = 'estacionamento/autenticacao';

export const logout = () => localStorage.removeItem(CHAVE);

export const gravaAutenticacao = (json) => localStorage.setItem(CHAVE, JSON.stringify(json));

export const getToken = () => {
    const local = localStorage.getItem(CHAVE);
    if (!local) return null;
    try {
        const json = JSON.parse(local);
        const decoded = jwtDecode(json.token);
        if (decoded.exp && decoded.exp <= Date.now() / 1000) {
            logout();
            return null;
        }
        return json.token;
    } catch {
        logout();
        return null;
    }
};

export const getUsuario = () => {
    const local = localStorage.getItem(CHAVE);
    if (!local || !getToken()) return null;
    try {
        const json = JSON.parse(local);
        return jwtDecode(json.token).usuario;
    } catch {
        return null;
    }
};

export const ehAdmin = () => getUsuario()?.tipo === 'A';
