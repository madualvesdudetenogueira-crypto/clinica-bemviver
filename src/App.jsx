
import { useState, useEffect } from 'react';

import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Pacientes from './pages/Pacientes';
import Medicos from './pages/Medicos';
import Agendamentos from './pages/Agendamentos';
import Configuracoes from './pages/Configuracoes';
import Acesso from './pages/Acesso';

import './App.css';

function lerDados(chave, padrao) {
  try {
    const dados = localStorage.getItem(chave);
    return dados ? JSON.parse(dados) : padrao;
  } catch {
    return padrao;
  }
}

function App() {
  const [usuario, setUsuario] = useState(null);
  const [pagina, setPagina] = useState('Dashboard');

  const [pacientes, setPacientes] = useState(() =>
    lerDados('clinica_pacientes', [
      'Ana Paula Souza',
      'Carlos Eduardo Lima',
      'Mariana Oliveira'
    ])
  );

  const [medicos, setMedicos] = useState(() =>
    lerDados('clinica_medicos', [
      'Dr. Roberto Almeida',
      'Dra. Juliana Martins',
      'Dr. Felipe Carvalho'
    ])
  );

  const [agendamentos, setAgendamentos] = useState(() =>
    lerDados('clinica_agendamentos', [])
  );

  useEffect(() => {
    localStorage.setItem('clinica_pacientes', JSON.stringify(pacientes));
  }, [pacientes]);

  useEffect(() => {
    localStorage.setItem('clinica_medicos', JSON.stringify(medicos));
  }, [medicos]);

  useEffect(() => {
    localStorage.setItem('clinica_agendamentos', JSON.stringify(agendamentos));
  }, [agendamentos]);

  if (!usuario) {
    return <Acesso entrar={setUsuario} />;
  }

  function sair() {
    setUsuario(null);
    setPagina('Dashboard');
  }

  return (
    <div className="container">

      <Sidebar pagina={pagina} setPagina={setPagina} />

      <main className="conteudo">

       <div className="barra-usuario">
  <button onClick={() => setUsuario(null)}>Sair</button>
</div>
 
        {pagina === 'Dashboard' && (
          <Dashboard
            pacientes={pacientes}
            medicos={medicos}
            agendamentos={agendamentos}
          />
        )}

        {pagina === 'Pacientes' && (
          <Pacientes
            pacientes={pacientes}
            setPacientes={setPacientes}
          />
        )}

        {pagina === 'Médicos' && (
          <Medicos
            medicos={medicos}
            setMedicos={setMedicos}
          />
        )}

        {pagina === 'Agendamentos' && (
          <Agendamentos
            agendamentos={agendamentos}
            setAgendamentos={setAgendamentos}
          />
        )}

        {pagina === 'Configurações' && <Configuracoes />}

      </main>
    </div>
  );
}

export default App;
