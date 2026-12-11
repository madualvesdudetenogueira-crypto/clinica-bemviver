
import { useState } from 'react';

function Pacientes({ pacientes, setPacientes }) {
  const [nome, setNome] = useState('');

  function adicionar(e) {
    e.preventDefault();

    const nomeLimpo = nome.trim();

    if (!nomeLimpo) return;

    setPacientes([...pacientes, nomeLimpo]);
    setNome('');
  }

  function excluir(indice) {
    const confirmar = window.confirm(
      'Deseja realmente excluir este paciente?'
    );

    if (confirmar) {
      setPacientes(pacientes.filter((_, i) => i !== indice));
    }
  }

  return (
    <section className="painel">
      <h1>Cadastro de Pacientes</h1>
      <p>Cadastre e gerencie os pacientes da clínica.</p>

      <form onSubmit={adicionar}>
        <label>Nome completo do paciente</label>

        <input
          type="text"
          placeholder="Digite o nome do paciente"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />

        <button type="submit">Cadastrar paciente</button>
      </form>

      <h3>Pacientes cadastrados ({pacientes.length})</h3>

      <div className="lista-cadastros">
        {pacientes.map((paciente, i) => (
          <div className="item-cadastro" key={i}>
            <span>♙ {paciente}</span>

            <button
              type="button"
              className="botao-excluir"
              onClick={() => excluir(i)}
            >
              Excluir
            </button>
          </div>
        ))}

        {pacientes.length === 0 && (
          <p>Nenhum paciente cadastrado.</p>
        )}
      </div>
    </section>
  );
}

export default Pacientes;
