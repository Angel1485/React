import { useAuth } from '../../context/AuthContext';
import { useLocalStorage } from '../../hooks/useLocalStorage';

export default function AsignacionEntrenamiento() {
  const { user } = useAuth();
  const [asignaciones] = useLocalStorage('gym_asignaciones', []);
  
  // Filtramos ESTRICTAMENTE las asignaciones donde este entrenador está involucrado
  const misClientes = asignaciones.filter(a => 
    a.entrenador.toLowerCase() === user?.name.toLowerCase()
  );

  return (
    <div className="page-container">
      <h2 className="section-title text-center">Mis Clientes y Rutinas</h2>
      <p style={{ textAlign: 'center', color: '#64748b', marginBottom: '2rem' }}>
        Aquí puedes ver los clientes que el administrador te ha asignado y las rutinas que deben seguir.
      </p>

      {misClientes.length === 0 ? (
        <div className="form-card mx-auto">
          <p style={{ textAlign: 'center', fontWeight: 'bold', color: '#64748b' }}>
            Aún no tienes clientes asignados. El administrador debe asignarte uno.
          </p>
        </div>
      ) : (
        <div className="tabla-container">
          <table>
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Rutina Asignada</th>
                <th>Estado de Aceptación</th>
                <th>Fecha</th>
              </tr>
            </thead>
            <tbody>
              {misClientes.map((c) => (
                <tr key={c.id}>
                  <td data-label="Cliente" style={{ textTransform: 'capitalize', fontWeight: 'bold' }}>
                    {c.cliente}
                  </td>
                  <td data-label="Rutina">{c.rutina}</td>
                  <td data-label="Estado">
                    <span className={`badge ${c.estado === 'Aceptado' ? 'badge-paid' : 'badge-pending'}`}>
                      {c.estado}
                    </span>
                  </td>
                  <td data-label="Fecha">{c.fecha}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}