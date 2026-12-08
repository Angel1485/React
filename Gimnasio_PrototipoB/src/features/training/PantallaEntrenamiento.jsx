import { useLocalStorage } from '../../hooks/useLocalStorage';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export default function PantallaEntrenamiento() {
  const { user } = useAuth();
  const [entrenamientos, setEntrenamientos] = useLocalStorage('gym_entrenamientos', []);
  const { showToast } = useToast();
  
  const misEntrenamientos = entrenamientos.filter(e => e.cliente.toLowerCase() === user?.name.toLowerCase());
  const pendiente = misEntrenamientos.find(e => e.estado === 'Pendiente');
  const aceptado = misEntrenamientos.find(e => e.estado === 'Aceptado');

  const handleAceptar = (id) => {
    setEntrenamientos(entrenamientos.map(e => e.id === id ? { ...e, estado: 'Aceptado' } : e));
    showToast('¡Has aceptado la rutina!', 'success');
  };

  const handleRechazar = (id) => {
    if(window.confirm('¿Rechazar esta rutina?')) {
      setEntrenamientos(entrenamientos.map(e => e.id === id ? { ...e, estado: 'Rechazado' } : e));
      showToast('Rutina rechazada', 'error');
    }
  };

  return (
    <div>
      <h2 className="section-title">Mi Entrenamiento</h2>

      {pendiente && (
        <div className="alerta-pendiente">
          <h3>🔔 ¡Nueva Rutina Asignada!</h3>
          <p>Tu entrenador te ha asignado: <strong>{pendiente.rutina}</strong></p>
          <div className="acciones-alerta">
            <button className="btn-success" onClick={() => handleAceptar(pendiente.id)}>✅ Aceptar</button>
            <button className="btn-danger" onClick={() => handleRechazar(pendiente.id)}>❌ Rechazar</button>
          </div>
        </div>
      )}

      {aceptado ? (
        <div className="form-card">
          <h3>🏋️ Mi Rutina Actual: {aceptado.rutina}</h3>
          <div className="rutina-detalle">
            <ul>
              <li>Calentamiento: 10 min bicicleta</li>
              <li>Press Banca: 4x10</li>
              <li>Sentadillas: 4x12</li>
            </ul>
          </div>
        </div>
      ) : !pendiente && (
        <div className="form-card"><p>No tienes rutinas activas ni pendientes.</p></div>
      )}
    </div>
  );
}