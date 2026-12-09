import { useAuth } from '../../context/AuthContext';
import { useLocalStorage } from '../../hooks/useLocalStorage';

export default function Dashboard() {
  const { user } = useAuth();
  const [asignaciones] = useLocalStorage('gym_asignaciones', []);
  
  // Si es entrenador, filtra sus clientes
  const misClientes = asignaciones.filter(a => a.entrenador === user?.name);

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h2>Hola, {user?.name} 👋</h2>
        <p>Bienvenido al sistema del gimnasio.</p>
      </header>

      {/* --- DASHBOARD ADMIN --- */}
      {user?.role === 'admin' && (
        <>
          <h3 className="section-title">Administración Global</h3>
          <div className="stats-grid">
            <div className="stat-card admin-card"><h4>Miembros Totales</h4><p className="stat-number">120</p></div>
            <div className="stat-card admin-card"><h4>Ingresos del Mes</h4><p className="stat-number">$4,200</p></div>
          </div>
        </>
      )}

      {/* --- DASHBOARD ENTRENADOR --- */}
      {user?.role === 'trainer' && (
        <>
          <h3 className="section-title">Mi Panel de Entrenador</h3>
          <div className="stats-grid">
            <div className="stat-card"><h4>Clientes Asignados</h4><p className="stat-number">{misClientes.length}</p></div>
          </div>

          <h4 style={{ marginTop: '2rem', marginBottom: '1rem' }}>Mis Clientes y Rutinas</h4>
          <div className="tabla-container">
            <table>
              <thead><tr><th>Cliente</th><th>Rutina Asignada</th><th>Estado</th></tr></thead>
              <tbody>
                {misClientes.length > 0 ? misClientes.map(c => (
                  <tr key={c.id}>
                    <td data-label="Cliente">{c.cliente}</td>
                    <td data-label="Rutina">{c.rutina}</td>
                    <td data-label="Estado">
                      <span className={`badge ${c.estado === 'Aceptado' ? 'badge-paid' : 'badge-pending'}`}>{c.estado}</span>
                    </td>
                  </tr>
                )) : (
                  <tr><td colSpan="3" style={{ textAlign: 'center' }}>Aún no tienes clientes asignados.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* --- DASHBOARD CLIENTE --- */}
      {user?.role === 'client' && (
        <>
          <h3 className="section-title">Mi Espacio</h3>
          <div className="stats-grid">
            <div className="stat-card client-card">
              <h4>Mi Membresía</h4>
              <p className="stat-detail">Activa</p>
            </div>
            <div className="stat-card client-card">
              <h4>Mi Rutina</h4>
              <p className="stat-detail">Revisa tus ejercicios</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}