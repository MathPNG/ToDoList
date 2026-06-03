function TabelaContatos({listaContatos, prepararEdicao, excluirContato}){
    if(listaContatos.length === 0){
        return <p>Nenhum contato cadastrado</p>
    }

    return(
        <table className="tabela-contatos">
            <thead>
                <tr>
                    <th>Nome do Contato</th>
                    <th>E-mail</th>
                    <th>Telefone</th>
                    <th className="acoes-tabela">Ações</th>
                </tr>
            </thead>
            <tbody>
                {listaContatos.map((contato) => (
                    <tr key={contato.id}>
                        <td>{contato.nome}</td>
                        <td>{contato.email}</td>
                        <td>{contato.telefone}</td>
                        <td className="acoes-tabela">
                            <button
                            onClick={() => prepararEdicao(contato)}
                            className="btn-acao"
                            >
                                Editar
                            </button>
                            <button
                            onClick={() => excluirContato(contato.id)}
                            className="btn-acao btn-excluir"
                            >
                                Excluir
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

export default TabelaContatos;