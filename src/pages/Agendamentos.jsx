
import { useState } from 'react';

function Agendamentos({ agendamentos, setAgendamentos }) {
  const [paciente, setPaciente] = useState('');
  const [data, setData] = useState('');
  const [editando, setEditando] = useState(null);

  function formatarData(valor) {
    const numeros = valor.replace(/\D/g, '').slice(0, 8);

    if (numeros.length <= 2) return numeros;

    if (numeros.length <= 4) {
      return numeros.slice(0, 2) + '/' + numeros.slice(2);
    }

    return (
      numeros.slice(0, 2) + '/' +
      numeros.slice(2, 4) + '/' +
      numeros.slice(4)
    );
  }

  function dataValida(valor) {
    const partes = valor.split('/');

    if (partes.length !== 3 || partes[2].length !== 4) {
      return false;
    }

    const [dia, mes, ano] = partes.map(Number);

    const dataTeste = new Date(ano, mes - 1, dia);

    return (
      dataTeste.getDate() === dia &&
      dataTeste.getMonth() === mes - 1 &&
      dataTeste.getFullYear() === ano
    );
  }

  function paraISO(valor) {
    const [dia, mes, ano] = valor.split('/');
    return `${ano}-${mes}-${dia}`;
  }

  function paraBrasileiro(valor) {
    if (valor.includes('-')) {
      const [ano, mes, dia] = valor.split('-');
      return `${dia}/${mes}/${ano}`;
    }

    return valor;
  }

  function salvar(e) {
    e.preventDefault();

    if (!dataValida(data)) {
      alert('Digite uma data válida no formato DD/MM/AAAA.');
      return;
    }

    const novoAgendamento = {
      paciente: paciente.trim(),
      data: paraISO(data)
    };

    if (editando !== null) {
      setAgendamentos(
        agendamentos.map((a, i) =>
          i === editando ? novoAgendamento : a
        )
      );

      setEditando(null);
    } else {
      setAgendamentos([
        ...agendamentos,
        novoAgendamento
      ]);
    }

    setPaciente('');
    setData('');
  }

  function editar(indice) {
    const agendamento = agendamentos[indice];

    setPaciente(agendamento.paciente);
    setData(paraBrasileiro(agendamento.data));
    setEditando(indice);
  }

  function cancelarEdicao() {
    setPaciente('');
    setData('');
    setEditando(null);
  }

  function excluir(indice) {
    const confirmar = window.confirm(
      'Deseja realmente excluir este agendamento?'
    );

    if (confirmar) {
      setAgendamentos(
        agendamentos.filter((_, i) => i !== indice)
      );

      if (editando === indice) {
        cancelarEdicao();
      } else if (editando !== null && editando > indice) {
        setEditando(editando - 1);
      }
    }
  }

  return (
    <section className="painel">

      <h1>Agendamentos</h1>
      <p>Gerencie as consultas da clínica.</p>

      <form onSubmit={salvar}>

        <label>Nome do paciente</label>

        <input
          type="text"
          placeholder="Digite o nome do paciente"
          value={paciente}
          onChange={(e) => setPaciente(e.target.value)}
          required
        />

        <label>Data da consulta</label>

        <input
          type="text"
          placeholder="DD/MM/AAAA"
          value={data}
          onChange={(e) => setData(formatarData(e.target.value))}
          maxLength={10}
          inputMode="numeric"
          required
        />

        <button type="submit">
          {editando !== null
            ? 'Salvar alterações'
            : 'Cadastrar agendamento'}
        </button>

        {editando !== null && (
          <button
            type="button"
            className="botao-cancelar"
            onClick={cancelarEdicao}
          >
            Cancelar edição
          </button>
        )}

      </form>

      <h3>Consultas cadastradas ({agendamentos.length})</h3>

      <div className="lista-cadastros">

        {agendamentos.map((agendamento, i) => (
          <div className="item-cadastro" key={i}>

            <div>
              <strong>{agendamento.paciente}</strong>
              <p>Data: {paraBrasileiro(agendamento.data)}</p>
            </div>

            <div className="acoes-agendamento">

              <button
                type="button"
                className="botao-editar"
                onClick={() => editar(i)}
              >
                Editar
              </button>

              <button
                type="button"
                className="botao-excluir"
                onClick={() => excluir(i)}
              >
                Excluir
              </button>

            </div>
          </div>
        ))}

        {agendamentos.length === 0 && (
          <p>Nenhum agendamento cadastrado.</p>
        )}

      </div>
    </section>
  );
}

export default Agendamentos;
