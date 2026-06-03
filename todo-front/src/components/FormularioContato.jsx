function FormularioContato({dadosFormulario, atualizarCampo, salvarContato}){
    return(
        <form onSubmit={salvarContato} className="formulario">
            <input 
            name="nome"
            placeholder="Digite o Nome"
            value={dadosFormulario.nome}
            onChange={atualizarCampo}
            required
            className="input-padrao"
            />

            <input 
            name="email"
            placeholder="Digite o E-mail"
            value={dadosFormulario.email}
            onChange={atualizarCampo}
            required
            className="input-padrao"
            />

            <input 
            name="telefone"
            placeholder="Digite o Telefone"
            value={dadosFormulario.telefone}
            onChange={atualizarCampo}
            required
            className="input-padrao"
            />

            <button type="submit" className="btn-acao">
                {dadosFormulario.id === 0 ? 'Adicionar novo' : 'Salvar alteração'}
            </button>

        </form>
    )
}

export default FormularioContato;   