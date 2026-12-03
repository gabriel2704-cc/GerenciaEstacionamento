import { useEffect, useState } from 'react';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Alerta from '../../comuns/Alerta';
import CampoEntrada from '../../comuns/CampoEntrada';
import { fetchApi } from '../../../servicos/api';
import { gravaAutenticacao } from '../../../seguranca/Autenticacao';

const API = process.env.REACT_APP_ENDERECO_API;

function MeusDados({ onAtualizado }) {
  const [objeto, setObjeto] = useState({ email: '', tipo: '', nome: '', telefone: '', senha: '' });
  const [alerta, setAlerta] = useState({ status: '', message: '' });

  useEffect(() => {
    (async () => {
      try {
        const resposta = await fetchApi(`${API}/usuarios/me`);
        const dados = await resposta.json();
        if (resposta.ok) {
          setObjeto({ ...dados, senha: '' });
        } else {
          setAlerta({ status: 'error', message: dados.message || 'Erro ao carregar dados' });
        }
      } catch {
        setAlerta({ status: 'error', message: 'Servidor indisponível. Tente novamente.' });
      }
    })();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setObjeto({ ...objeto, [name]: value });
  };

  const salvar = async (event) => {
    event.preventDefault();
    try {
      const resposta = await fetchApi(`${API}/usuarios/me`, {
        method: 'PUT',
        body: JSON.stringify({ nome: objeto.nome, telefone: objeto.telefone, senha: objeto.senha }),
      });
      const retorno = await resposta.json();
      if (retorno.status === 'success') {
        if (retorno.token) gravaAutenticacao({ token: retorno.token });
        setObjeto({ ...retorno.objeto, senha: '' });
        setAlerta({ status: 'success', message: retorno.message });
        if (onAtualizado) onAtualizado();
      } else {
        setAlerta({ status: 'error', message: retorno.message || 'Erro ao atualizar' });
      }
    } catch {
      setAlerta({ status: 'error', message: 'Servidor indisponível. Tente novamente.' });
    }
  };

  return (
    <Row className="justify-content-center">
      <Col md={6} lg={5}>
        <h2 className="mb-3">Meus dados</h2>
        <Alerta alerta={alerta} />
        <Form onSubmit={salvar}>
          <CampoEntrada value={objeto.email} id="txtEmailMe" name="email" label="E-mail" tipo="email" readonly />
          <CampoEntrada value={objeto.tipo === 'A' ? 'Administrador' : 'Usuário'} id="txtTipoMe" name="tipo" label="Tipo" tipo="text" readonly />
          <CampoEntrada value={objeto.nome} id="txtNomeMe" name="nome" label="Nome" tipo="text"
            onchange={handleChange} msginvalido="Informe o nome" requerido />
          <CampoEntrada value={objeto.telefone} id="txtTelefoneMe" name="telefone" label="Telefone" tipo="text"
            onchange={handleChange} msginvalido="Informe o telefone" requerido />
          <CampoEntrada value={objeto.senha} id="txtSenhaMe" name="senha" label="Nova senha (opcional)" tipo="password"
            onchange={handleChange} />
          <Button type="submit" variant="primary" className="w-100">Salvar</Button>
        </Form>
      </Col>
    </Row>
  );
}

export default MeusDados;
