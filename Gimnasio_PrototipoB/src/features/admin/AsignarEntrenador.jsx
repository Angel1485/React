import { useState } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { useToast } from '../../context/ToastContext';

export default function AsignarEntrenador() {
  const [users] = useLocalStorage('gym_users', []);
  const [asignaciones, setAsignaciones] = useLocalStorage('gym_asignaciones', []);
  const [rutinas] = useLocalStorage('gym_rutinas', ['Hipertrofia - Fase 1', 'Pérdida de Grasa - Cardio', 'Fuerza Máxima - Powerlifting']);
  const { showToast } = useToast();

  const [cliente, setCliente] = useState('');
  const [entrenador, setEntrenador] = useState('');
  const [rutina, setRutina] = useState('');

  // Filtros estrictos para el select
  const clientesReales = users.filter(u => u.role === 'client' || u.role === 'cliente');
  const entrenadoresReales = users.filter(u => u.role === 'trainer' || u.role === 'entrenador');

  const handleAsignar = (e) => {
    e.preventDefault();
    if (!cliente || !entrenador || !rutina) return showToast('Completa todos los campos', 'error');
    
    const nuevaAsignacion = {
      id: Date.now(),
      cliente,
      entrenador,
      rutina,
      estado: 'Pendiente',
      fecha: new Date().toLocaleDateString()
    };

    setAsignaciones([...asignaciones, nuevaAsignacion]);
    showToast('Asignación exitosa', 'success');
    setCliente(''); setEntrenador(''); setRutina('');
  };

  return (
    <div className="page-container">
      <h2 className="section-title text-center">Asignar Entrenador y Rutina</h2>
      
      <div className="form-card mx-auto" style={{ marginBottom: '3rem' }}>
        <form onSubmit={handleAsignar}>
          <label>1. Cliente:</label>
          <select value={cliente} onChange={e => setCliente(e.target.value)}>
            <option value="">-- Selecciona un cliente --</option>
            {clientesReales.map(c => (
              <option key={c.email} value={c.email.split('@')[0]}>{c.email.split('@')[0]}</option>
            ))}
          </select>

          <label>2. Entrenador:</label>
          <select value={entrenador} onChange={e => setEntrenador(e.target.value)}>
            <option value="">-- Selecciona un entrenador --</option>
            {entrenadoresReales.map(e => (
              <option key={e.email} value={e.email.split('@')[0]}>{e.email.split('@')[0]}</option>
            ))}
          </select>

          <label>3. Rutina:</label>
          <select value={rutina} onChange={e => setRutina(e.target.value)}>
            <option value="">-- Selecciona una rutina --</option>
            {rutinas.map((r, i) => <option key={i} value={r}>{r}</option>)}
          </select>

          <button type="submit" className="btn-primary btn-block" style={{ marginTop: '1.5rem' }}>Asignar Ahora</button>
        </form>
      </div>

      <h3 className="section-title text-center">Historial de Asignaciones</h3>
      <div className="tabla-container">
        <table>
          <thead><tr><th>Cliente</th><th>Entrenador</th><th>Rutina</th><th>Estado</th></tr></thead>
          <tbody>
            {asignaciones.length > 0 ? asignaciones.map((a) => (
              <tr key={a.id}>
                <td data-label="Cliente">{a.cliente}</td>
                <td data-label="Entrenador">{a.entrenador}</td>
                <td data-label="Rutina">{a.rutina}</td>
                <td data-label="Estado"><span className="badge badge-pending">{a.estado}</span></td>
              </tr>
            )) : (
              <tr><td colSpan="4" style={{ textAlign: 'center' }}>No hay asignaciones aún</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}