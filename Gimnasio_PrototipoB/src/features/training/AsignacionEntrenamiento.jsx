import { useState } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { useToast } from '../../context/ToastContext';

export default function AsignacionEntrenamiento() {
  const [cliente, setCliente] = useState('');
  const [rutina, setRutina] = useState('');
  const [entrenamientos, setEntrenamientos] = useLocalStorage('gym_entrenamientos', []);
  const [users] = useLocalStorage('gym_users', []); // <-- Traemos los usuarios registrados
  const { showToast } = useToast();

  // Filtramos solo los que tienen el rol de 'client'
  const clientesRegistrados = users.filter(u => u.role === 'client');

  const handleAsignar = (e) => {
    e.preventDefault();
    if (!cliente || !rutina) return showToast('Selecciona un cliente y una rutina', 'error');
    
    const nuevo = { 
      id: Date.now(), 
      cliente, 
      rutina, 
      estado: 'Pendiente', 
      fecha: new Date().toLocaleDateString() 
    };
    
    setEntrenamientos([...entrenamientos, nuevo]);
    showToast(`Rutina asignada a ${cliente}`, 'success');
    setCliente(''); 
    setRutina('');
  };

  return (
    <div>
      <h2 className="section-title">Asignar Rutina a Cliente (Admin)</h2>
      
      <form className="form-card" onSubmit={handleAsignar}>
        <label>Seleccionar Cliente:</label>
        <select value={cliente} onChange={e => setCliente(e.target.value)}>
          <option value="">-- Selecciona un cliente registrado --</option>
          {clientesRegistrados.map(c => (
            // Usamos el correo como value único y mostramos el nombre formateado
            <option key={c.email} value={c.email.split('@')[0]}>
              {c.email.split('@')[0]}
            </option>
          ))}
        </select>
        {clientesRegistrados.length === 0 && (
          <p style={{color: '#ef4444', fontSize: '0.85rem', marginTop: '0.5rem'}}>
            No hay clientes registrados aún. Pide a un cliente que cree su cuenta.
          </p>
        )}

        <label>Tipo de Entrenamiento:</label>
        <select value={rutina} onChange={e => setRutina(e.target.value)}>
          <option value="">-- Selecciona --</option>
          <option value="Hipertrofia - Fase 1">Hipertrofia - Fase 1</option>
          <option value="Pérdida de Grasa - Cardio">Pérdida de Grasa - Cardio</option>
          <option value="Fuerza Máxima - Powerlifting">Fuerza Máxima - Powerlifting</option>
        </select>
        
        <button className="btn-primary" type="submit">Asignar Entrenamiento</button>
      </form>

      <h3 className="section-title" style={{ marginTop: '2rem' }}>Historial de Asignaciones</h3>
      <div className="tabla-container">
        <table>
          <thead><tr><th>Cliente</th><th>Rutina</th><th>Estado</th><th>Fecha</th></tr></thead>
          <tbody>
            {entrenamientos.length > 0 ? entrenamientos.map(ent => (
              <tr key={ent.id}>
                <td style={{textTransform: 'capitalize'}}>{ent.cliente}</td>
                <td>{ent.rutina}</td>
                <td><span className={`badge ${ent.estado === 'Aceptado' ? 'badge-paid' : 'badge-pending'}`}>{ent.estado}</span></td>
                <td>{ent.fecha}</td>
              </tr>
            )) : (
              <tr><td colSpan="4" style={{textAlign: 'center', padding: '2rem'}}>No hay rutinas asignadas todavía.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}