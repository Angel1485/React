import { useLocalStorage } from '../../hooks/useLocalStorage';

export default function GestionClientes() {
  const [users] = useLocalStorage('gym_users', []);

  const clientes = users.filter(u => {
    const role = u.role ? u.role.toLowerCase().trim() : '';
    return role === 'client' || role === 'cliente';
  });

  return (
    <div className="page-container">
      <h2 className="section-title text-center">Gestión de Clientes</h2>
      
      <div className="tabla-container">
        <table>
          <thead>
            <tr>
              <th>Nombre del Cliente</th>
              <th>Correo Electrónico</th>
              <th>Rol</th>
            </tr>
          </thead>
          <tbody>
            {clientes.length > 0 ? clientes.map((c, i) => (
              <tr key={i}>
                <td data-label="Nombre" style={{ textTransform: 'capitalize', fontWeight: 'bold' }}>
                  {c.email.split('@')[0]}
                </td>
                <td data-label="Correo">{c.email}</td>
                <td data-label="Rol">
                  <span style={{ background: '#dcfce7', color: '#166534', padding: '0.2rem 0.6rem', borderRadius: '20px', fontWeight: 'bold' }}>
                    Cliente
                  </span>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan="3" style={{ textAlign: 'center', padding: '2rem' }}>
                  No hay clientes registrados aún.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}