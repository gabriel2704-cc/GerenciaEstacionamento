import { useContext } from 'react';
import Button from 'react-bootstrap/Button';
import Table from 'react-bootstrap/Table';
import VeiculoContext from './VeiculoContext';
import { ehAdmin } from '../../../seguranca/Autenticacao';

function Tabela() {
  const { alerta, listaObjetos, remover, novoObjeto, editarObjeto } = useContext(VeiculoContext);

  return (
    <>
      {alerta.message && (
        <div className={`alert alert-${alerta.status === 'success' ? 'success' : 'warning'}`} role="alert">
          {alerta.message}
        </div>
      )}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Veículos</h2>
        <Button variant="primary" onClick={novoObjeto}>
          Novo <i className="bi bi-file-earmark-plus" aria-hidden="true"></i>
        </Button>
      </div>
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>Placa</th>
            <th>Modelo</th>
            <th>Cor</th>
            <th className="text-center">Ações</th>
          </tr>
        </thead>
        <tbody>
          {listaObjetos.length === 0 ? (
            <tr>
              <td colSpan={4} className="text-center">Nenhum veículo cadastrado.</td>
            </tr>
          ) : listaObjetos.map((objeto) => (
            <tr key={objeto.id}>
              <td>{objeto.placa}</td>
              <td>{objeto.modelo}</td>
              <td>{objeto.cor}</td>
              <td className="text-center">
                <Button variant="info" size="sm" className="me-2" onClick={() => editarObjeto(objeto.id)}>
                  Editar <i className="bi bi-pencil-square" aria-hidden="true"></i>
                </Button>
                {ehAdmin() && (
                  <Button variant="danger" size="sm" onClick={() => remover(objeto.id)}>
                    Excluir <i className="bi bi-trash" aria-hidden="true"></i>
                  </Button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  );
}

export default Tabela;
