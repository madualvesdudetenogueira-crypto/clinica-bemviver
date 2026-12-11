
function Sidebar({ pagina, setPagina }) {
  const menus = [
    'Dashboard',
    'Pacientes',
    'Médicos',
    'Agendamentos',
    'Configurações'
  ];

  return (
    <aside className="sidebar">
     <h2>✚ Clínica BemViver</h2> 

      {menus.map((menu) => (
        <button
          key={menu}
          className={pagina === menu ? 'ativo' : ''}
          onClick={() => setPagina(menu)}
        >
          {menu}
        </button>
      ))}
    </aside>
  );
}

export default Sidebar;
