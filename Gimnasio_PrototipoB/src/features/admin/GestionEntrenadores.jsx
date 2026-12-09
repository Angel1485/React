import { useLocalStorage } from '../../hooks/useLocalStorage';

export default function GestionEntrenadores() {
  const [users] = useLocalStorage('gym_users', []);
  const [asignaciones] = useLocalStorage('gym_asignaciones', []);

  // Filtro robusto: ignora mayúsculas/minúsculas y espacios en blanco
  const entrenadores = users.filter(u => {
    const role = u.role ? u.role.toLowerCase().trim() : '';
    return role === 'trainer' || role === 'entrenador';
  });

  const contarClientes = (nombreEntrenador) => {
    return asignaciones.filter(a => a.entrenador === nombreEntrenador).length;
  };

  return (
    <div className="page-container">
      <h2 className="section-title text-center">Gestión de Entrenadores</h2>
      
      <div className="tabla-container">
        <table>
          <thead>
            <tr>
              <th>Nombre del Entrenador</th>
              <th>Correo Electrónico</th>
              <th>Clientes Asignados</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {entrenadores.length > 0 ? entrenadores.map((e, i) => (
              <tr key={i}>
                <td data-label="Entrenador" style={{ textTransform: 'capitalize', fontWeight: 'bold' }}>
                  {e.email.split('@')[0]}
                </td>
                <td data-label="Correo">{e.email}</td>
                <td data-label="Clientes">
                  <span style={{ background: '#e0f2fe', color: '#0369a1', padding: '0.2rem 0.6rem', borderRadius: '20px', fontWeight: 'bold' }}>
                    {contarClientes(e.email.split('@')[0])} clientes
                  </span>
                </td>
                <td data-label="Estado">
                  <span style={{ background: '#dcfce7', color: '#166534', padding: '0.2rem 0.5rem', borderRadius: '4px', fontWeight: 'bold' }}>
                    Activo
                  </span>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan="4" style={{ textAlign: 'center', padding: '2rem' }}>
                  No hay entrenadores registrados. Asegúrate de crear un usuario con el rol de "Entrenador".
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}