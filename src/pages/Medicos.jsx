
import { useState } from 'react';

function Medicos({ medicos, setMedicos }) {
  const [nome, setNome] = useState('');

  function adicionar(e) {
    e.preventDefault();

    const nomeLimpo = nome.trim();

    if (!nomeLimpo) return;

    setMedicos([...medicos, nomeLimpo]);
    setNome('');
  }

  function excluir(indice) {
    const confirmar = window.confirm(
      'Deseja realmente excluir este médico?'
    );

    if (confirmar) {
      setMedicos(medicos.filter((_, i) => i !== indice));
    }
  }

  return (
    <section className="painel">
      <h1>Cadastro de Médicos</h1>
      <p>Cadastre e gerencie os profissionais da clínica.</p>

      <form onSubmit={adicionar}>
        <label>Nome completo do médico</label>

        <input
          type="text"
          placeholder="Digite o nome do médico"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />

        <button type="submit">Cadastrar médico</button>
      </form>

      <h3>Médicos cadastrados ({medicos.length})</h3>

      <div className="lista-cadastros">
        {medicos.map((medico, i) => (
          <div className="item-cadastro" key={i}>
            <span>✚ {medico}</span>

            <button
              type="button"
              className="botao-excluir"
              onClick={() => excluir(i)}
            >
              Excluir
            </button>
          </div>
        ))}

        {medicos.length === 0 && (
          <p>Nenhum médico cadastrado.</p>
        )}
      </div>
    </section>
  );
}

export default Medicos;
