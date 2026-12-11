
function Dashboard({ pacientes, medicos, agendamentos }) {
  return (
    <>
      <h1>Dashboard</h1>
      <p>Bem-vindo ao Clínica+!</p>

      <div className="cards">
        <div className="card">
          <h3>Pacientes</h3>
          <h2>{pacientes.length}</h2>
        </div>

        <div className="card">
          <h3>Médicos</h3>
          <h2>{medicos.length}</h2>
        </div>

        <div className="card">
          <h3>Agendamentos</h3>
          <h2>{agendamentos.length}</h2>
        </div>
      </div>
    </>
  );
}

export default Dashboard;
