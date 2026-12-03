import { useState } from 'react';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Alerta from '../../comuns/Alerta';
import CampoEntrada from '../../comuns/CampoEntrada';

const API = process.env.REACT_APP_ENDERECO_API;

function Cadastro({ voltar }) {
  const [objeto, setObjeto] = useState({ nome: '', email: '', telefone: '', senha: '' });
  const [alerta, setAlerta] = useState({ status: '', message: '' });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setObjeto({ ...objeto, [name]: value });
  };

  const cadastrar = async (event) => {
    event.preventDefault();
    try {
      const resposta = await fetch(`${API}/usuarios`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(objeto),
      });
      const retorno = await resposta.json();
      if (retorno.status === 'success') {
        voltar('Cadastro realizado. Faça login.');
      } else {
        setAlerta({ status: 'error', message: retorno.message || 'Erro ao cadastrar' });
      }
    } catch {
      setAlerta({ status: 'error', message: 'Servidor indisponível. Tente novamente.' });
    }
  };

  return (
    <Row className="justify-content-center">
      <Col md={6} lg={5}>
        <h2 className="mb-3">Criar conta</h2>
        <Alerta alerta={alerta} />
        <Form onSubmit={cadastrar}>
          <CampoEntrada value={objeto.nome} id="txtNome" name="nome" label="Nome" tipo="text"
            onchange={handleChange} msginvalido="Informe o nome" requerido />
          <CampoEntrada value={objeto.email} id="txtEmailCad" name="email" label="E-mail" tipo="email"
            onchange={handleChange} msginvalido="Informe o e-mail" requerido />
          <CampoEntrada value={objeto.telefone} id="txtTelefone" name="telefone" label="Telefone" tipo="text"
            onchange={handleChange} msginvalido="Informe o telefone" requerido />
          <CampoEntrada value={objeto.senha} id="txtSenhaCad" name="senha" label="Senha" tipo="password"
            onchange={handleChange} msginvalido="Informe a senha" requerido />
          <Button type="submit" variant="primary" className="w-100 mb-2">Cadastrar</Button>
          <Button variant="link" className="w-100" onClick={() => voltar('')}>Voltar ao login</Button>
        </Form>
      </Col>
    </Row>
  );
}

export default Cadastro;
