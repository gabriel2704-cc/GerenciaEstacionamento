import { useState } from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Vaga from './componentes/telas/vaga/Vaga';
import Veiculo from './componentes/telas/veiculo/Veiculo';
import Permanencia from './componentes/telas/permanencia/Permanencia';
import Login from './componentes/telas/login/Login';
import Cadastro from './componentes/telas/login/Cadastro';
import MeusDados from './componentes/telas/usuario/MeusDados';
import { getToken, getUsuario, logout } from './seguranca/Autenticacao';

function App() {
  const [autenticado, setAutenticado] = useState(!!getToken());
  const [telaAtual, setTelaAtual] = useState('vagas');
  const [telaLogin, setTelaLogin] = useState('login');
  const [msgLogin, setMsgLogin] = useState('');
  const [versaoUsuario, setVersaoUsuario] = useState(0);

  if (!autenticado) {
    if (telaLogin === 'cadastro') {
      return (
        <Container className="py-4">
          <Cadastro voltar={(msg) => { setMsgLogin(msg || ''); setTelaLogin('login'); }} />
        </Container>
      );
    }
    return (
      <Container className="py-4">
        <Login mensagem={msgLogin} onLogin={() => { setAutenticado(true); setTelaAtual('vagas'); }}
          irParaCadastro={() => { setMsgLogin(''); setTelaLogin('cadastro'); }} />
      </Container>
    );
  }

  const usuario = getUsuario();
  const renderTela = () => {
    switch (telaAtual) {
      case 'veiculos':
        return <Veiculo />;
      case 'permanencias':
        return <Permanencia />;
      case 'meusdados':
        return <MeusDados onAtualizado={() => setVersaoUsuario(v => v + 1)} />;
      default:
        return <Vaga />;
    }
  };

  return (
    <>
      <Navbar bg="primary" data-bs-theme="dark">
        <Container>
          <Navbar.Brand>Gerenciamento de Estacionamento</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link active={telaAtual === 'vagas'} onClick={() => setTelaAtual('vagas')}>Vagas</Nav.Link>
            <Nav.Link active={telaAtual === 'veiculos'} onClick={() => setTelaAtual('veiculos')}>Veículos</Nav.Link>
            <Nav.Link active={telaAtual === 'permanencias'} onClick={() => setTelaAtual('permanencias')}>Permanências</Nav.Link>
            <Nav.Link active={telaAtual === 'meusdados'} onClick={() => setTelaAtual('meusdados')}>Meus dados</Nav.Link>
          </Nav>
          <Nav>
            <Navbar.Text className="me-3" key={versaoUsuario}>{usuario?.nome}</Navbar.Text>
            <Nav.Link onClick={() => { logout(); setAutenticado(false); setTelaLogin('login'); }}>Sair</Nav.Link>
          </Nav>
        </Container>
      </Navbar>
      <Container className="py-4">
        {renderTela()}
      </Container>
    </>
  );
}

export default App;
