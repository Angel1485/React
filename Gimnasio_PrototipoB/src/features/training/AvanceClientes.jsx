import { useAuth } from '../../context/AuthContext';
import { useLocalStorage } from '../../hooks/useLocalStorage';

export default function AvanceClientes() {
  const { user } = useAuth();
  const [asignaciones] = useLocalStorage('gym_asignaciones', []);
  
  // Filtramos las asignaciones donde este entrenador está involucrado
  const misClientes = asignaciones.filter(a => a.entrenador === user?.name);

  return (
    <div>
      <h2 className="section-title">Mis Clientes y Rutinas</h2>
      {misClientes.length === 0 ? (
        <div className="form-card"><p>No tienes clientes asignados actualmente.</p></div>
      ) : (
        <div className="tabla-container">
          <table>
            <thead><tr><th>Cliente</th><th>Rutina Asignada</th><th>Estado</th><th>Fecha</th></tr></thead>
            <tbody>
              {misClientes.map((c) => (
                <tr key={c.id}>
                  <td data-label="Cliente">{c.cliente}</td>
                  <td data-label="Rutina">{c.rutina}</td>
                  <td data-label="Estado">
                    <span style={{ color: c.estado === 'Aceptado' ? 'green' : 'orange', fontWeight: 'bold' }}>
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