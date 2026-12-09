import { useLocalStorage } from '../../hooks/useLocalStorage';

export default function Auditoria() {
  const [logs] = useLocalStorage('gym_auditoria', [
    { id: 1, fecha: '2024-05-04 10:30', usuario: 'admin', accion: 'Asignó entrenador a juan' },
    { id: 2, fecha: '2024-05-04 11:00', usuario: 'trainer', accion: 'Asignó rutina a ana' },
    { id: 3, fecha: '2024-05-04 11:15', usuario: 'client', accion: 'Compró membresía VIP' },
  ]);

  return (
    <div>
      <h2 className="section-title">Módulo de Auditoría</h2>
      <div className="tabla-container">
        <table>
          <thead><tr><th>ID</th><th>Fecha / Hora</th><th>Usuario</th><th>Acción Realizada</th></tr></thead>
          <tbody>
            {logs.map(log => (
              <tr key={log.id}>
                <td>{log.id}</td>
                <td>{log.fecha}</td>
                <td style={{ textTransform: 'capitalize' }}>{log.usuario}</td>
                <td>{log.accion}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}