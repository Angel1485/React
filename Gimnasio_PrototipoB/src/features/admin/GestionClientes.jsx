import { useLocalStorage } from '../../hooks/useLocalStorage';

export default function GestionClientes() {
  const [users] = useLocalStorage('gym_users', []);
  const clientes = users.filter(u => u.role === 'client');

  return (
    <div>
      <h2 className="section-title">Gestión de Clientes</h2>
      <div className="tabla-container">
        <table>
          <thead><tr><th>Nombre</th><th>Correo</th><th>Rol</th></tr></thead>
          <tbody>
            {clientes.length > 0 ? clientes.map((c, i) => (
              <tr key={i}>
                <td style={{textTransform: 'capitalize'}}>{c.email.split('@')[0]}</td>
                <td>{c.email}</td>
                <td><span className="badge badge-paid">Cliente</span></td>
              </tr>
            )) : (
              <tr><td colSpan="3">No hay clientes registrados aún.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}