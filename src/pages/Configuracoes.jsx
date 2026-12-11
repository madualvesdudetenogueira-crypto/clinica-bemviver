
import { useState } from 'react';

function Configuracoes() {
  const [dados, setDados] = useState(() => {
    try {
      const salvos = localStorage.getItem('clinica_configuracoes');

      return salvos ? JSON.parse(salvos) : {
        nome: 'Clínica+',
        telefone: '',
        email: '',
        endereco: '',
        horario: '08:00 às 18:00'
      };
    } catch {
      return {
        nome: 'Clínica+',
        telefone: '',
        email: '',
        endereco: '',
        horario: '08:00 às 18:00'
      };
    }
  });

  const [mensagem, setMensagem] = useState('');

  function atualizar(campo, valor) {
    setDados({
      ...dados,
      [campo]: valor
    });

    setMensagem('');
  }

  function salvar(e) {
    e.preventDefault();

    localStorage.setItem(
      'clinica_configuracoes',
      JSON.stringify(dados)
    );

    setMensagem('Informações salvas com sucesso!');
  }

  return (
    <section className="painel configuracoes">

      <h1>Configurações da Clínica</h1>
      <p>Atualize as informações do estabelecimento.</p>

      <form onSubmit={salvar}>

        <h3>Informações principais</h3>

        <label>Nome da clínica</label>
        <input
          value={dados.nome}
          onChange={(e) => atualizar('nome', e.target.value)}
          required
        />

        <label>Telefone</label>
        <input
          placeholder="(24) 99999-9999"
          value={dados.telefone}
          onChange={(e) => atualizar('telefone', e.target.value)}
        />

        <label>E-mail</label>
        <input
          type="email"
          placeholder="contato@clinica.com"
          value={dados.email}
          onChange={(e) => atualizar('email', e.target.value)}
        />

        <label>Endereço</label>
        <input
          placeholder="Endereço da clínica"
          value={dados.endereco}
          onChange={(e) => atualizar('endereco', e.target.value)}
        />

        <label>Horário de funcionamento</label>
        <input
          placeholder="08:00 às 18:00"
          value={dados.horario}
          onChange={(e) => atualizar('horario', e.target.value)}
        />

        <button type="submit">Salvar informações</button>

        {mensagem && (
          <p className="mensagem-sucesso">{mensagem}</p>
        )}

      </form>

      <div className="sobre">
        <h3>Informações salvas</h3>

        <p><strong>Clínica:</strong> {dados.nome}</p>
        <p><strong>Telefone:</strong> {dados.telefone || 'Não informado'}</p>
        <p><strong>E-mail:</strong> {dados.email || 'Não informado'}</p>
        <p><strong>Endereço:</strong> {dados.endereco || 'Não informado'}</p>
        <p><strong>Funcionamento:</strong> {dados.horario}</p>
      </div>

      <div className="sobre">
        <h3>Sobre o sistema</h3>
        <p>Clínica+ - Sistema de Gestão de Clínica</p>
        <p>Versão 1.0.0</p>
      </div>

    </section>
  );
}

export default Configuracoes;
