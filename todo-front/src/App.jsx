import { useEffect, useState } from 'react';
import FormularioContato from './components/FormularioContato';
import TabelaContatos from './components/TabelaContatos';
import api from './services/api';
import './App.css';

function App() {
  const [listaContatos, setListaContatos] = useState([]);
  const [dadosFormulario, setDadosFormulario] = useState({
    id: 0, nome: '', email: '', telefone: ''
  });

  const buscarContatos = async () => {
    const resposta = await api.get();
    setListaContatos(resposta.data);
  };

  useEffect(() => {
    buscarContatos();

  }, [])

  const atualizarCampo = (event) => {
    const { name, value } = event.target;
    setDadosFormulario({ ...dadosFormulario, [name]: value })
  };

  const salvarContato = async (evento) => {
    evento.preventDefault();

    if (dadosFormulario.id === 0) {
      await api.post('', {
        nome: dadosFormulario.nome, email: dadosFormulario.email, telefone: dadosFormulario.telefone
      });
    } else {
      await api.put(`/${dadosFormulario.id}`, {
        nome: dadosFormulario.nome, email: dadosFormulario.email, telefone: dadosFormulario.telefone
      });
    }

    setDadosFormulario({ id: 0, nome: '', email: '', telefone: '' });
    buscarContatos();
  };

  const prepararEdicao = (contatoClicado) => {
    setDadosFormulario(contatoClicado);
  };

  const excluirContato = async (id) => {
    await api.delete(`/${id}`);
    buscarContatos();
  };

  return (
    <div className="container">
      <h1>Gerenciador de Contatos</h1>

      <FormularioContato
        dadosFormulario={dadosFormulario}
        atualizarCampo={atualizarCampo}
        salvarContato={salvarContato}
      />

      <TabelaContatos
        listaContatos={listaContatos}
        prepararEdicao={prepararEdicao}
        excluirContato={excluirContato}
      />
    </div>
  );
}

export default App;