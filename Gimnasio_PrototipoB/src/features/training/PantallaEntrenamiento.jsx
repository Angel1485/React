import { useLocalStorage } from '../../hooks/useLocalStorage';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export default function PantallaEntrenamiento() {
  const { user } = useAuth();
  const [entrenamientos, setEntrenamientos] = useLocalStorage('gym_asignaciones', []);
  const { showToast } = useToast();

  const misRutinas = entrenamientos.filter(e => e.cliente.toLowerCase() === user?.name.toLowerCase());
  const pendientes = misRutinas.filter(e => e.estado === 'Pendiente');
  const activas = misRutinas.filter(e => e.estado === 'Aceptado');

  const handleAceptar = (id) => {
    setEntrenamientos(entrenamientos.map(e => e.id === id ? { ...e, estado: 'Aceptado' } : e));
    showToast('Rutina aceptada. ¡A entrenar!', 'success');
  };

  const handleRechazar = (id) => {
    setEntrenamientos(entrenamientos.map(e => e.id === id ? { ...e, estado: 'Rechazado' } : e));
    showToast('Has rechazado la rutina', 'error');
  };

  return (
    <div className="page-container">
      <h2 className="section-title text-center">Mi Entrenamiento</h2>
      {pendientes.length > 0 && (
        <div style={{ marginBottom: '2rem' }}>
          <h3 style={{ marginBottom: '1rem', color: '#b45309', textAlign: 'center' }}>Nuevas Asignaciones Pendientes</h3>
          {pendientes.map(p => (
            <div key={p.id} className="alerta-pendiente" style={{ marginBottom: '1rem' }}>
              <p><strong>Entrenador:</strong> {p.entrenador}</p>
              <p><strong>Rutina:</strong> {p.rutina}</p>
              <div className="form-actions" style={{ marginTop: '1rem' }}>
                <button className="btn-primary" onClick={() => handleAceptar(p.id)}>Aceptar</button>
                <button className="btn-accent" onClick={() => handleRechazar(p.id)}>Rechazar</button>
              </div>
            </div>
          ))}
        </div>
      )}
      <h3 style={{ marginBottom: '1rem', textAlign: 'center' }}>Mis Rutinas Activas</h3>
      {activas.length > 0 ? (
        <div className="stats-grid">
          {activas.map(a => (
            <div key={a.id} className="stat-card client-card" style={{ textAlign: 'center' }}>
              <h4>Rutina: {a.rutina}</h4>
              <p>Entrenador: {a.entrenador}</p>
              <p>Estado: Aceptada</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="form-card mx-auto"><p style={{ textAlign: 'center' }}>No tienes rutinas activas actualmente.</p></div>
      )}
    </div>
  );
}