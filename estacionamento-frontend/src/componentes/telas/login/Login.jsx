import { useState } from 'react';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Alerta from '../../comuns/Alerta';
import CampoEntrada from '../../comuns/CampoEntrada';
import { gravaAutenticacao } from '../../../seguranca/Autenticacao';

const API = process.env.REACT_APP_ENDERECO_API;

function Login({ onLogin, irParaCadastro, mensagem }) {
  const [objeto, setObjeto] = useState({ email: '', senha: '' });
  const [alerta, setAlerta] = useState(mensagem ? { status: 'success', message: mensagem } : { status: '', message: '' });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setObjeto({ ...objeto, [name]: value });
  };

  const autenticar = async (event) => {
    event.preventDefault();
    try {
      const resposta = await fetch(`${API}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(objeto),
      });
      const retorno = await resposta.json();
      if (retorno.auth) {
        gravaAutenticacao(retorno);
        onLogin();
      } else {
        setAlerta({ status: 'error', message: retorno.message || 'Falha no login' });
      }
    } catch {
      setAlerta({ status: 'error', message: 'Servidor indisponível. Tente novamente.' });
    }
  };

  return (
    <Row className="justify-content-center">
      <Col md={5} lg={4}>
        <h2 className="mb-3">Login</h2>
        <Alerta alerta={alerta} />
        <Form onSubmit={autenticar}>
          <CampoEntrada value={objeto.email} id="txtEmail" name="email" label="E-mail" tipo="email"
            onchange={handleChange} msginvalido="Informe o e-mail" requerido />
          <CampoEntrada value={objeto.senha} id="txtSenha" name="senha" label="Senha" tipo="password"
            onchange={handleChange} msginvalido="Informe a senha" requerido />
          <Button type="submit" variant="primary" className="w-100 mb-2">Entrar</Button>
          <Button variant="link" className="w-100" onClick={irParaCadastro}>Criar conta</Button>
        </Form>
      </Col>
    </Row>
  );
}

export default Login;
