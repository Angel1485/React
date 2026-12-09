import { useState } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { useToast } from '../../context/ToastContext';

const RUTINAS_BASE = ['Hipertrofia - Fase 1', 'Pérdida de Grasa - Cardio', 'Fuerza Máxima - Powerlifting'];

export default function GestionRutinas() {
  const [rutinas, setRutinas] = useLocalStorage('gym_rutinas', RUTINAS_BASE);
  const [nuevaRutina, setNuevaRutina] = useState('');
  const { showToast } = useToast();

  const handleCrear = (e) => {
    e.preventDefault();
    if (!nuevaRutina.trim()) return showToast('Escribe un nombre para la rutina', 'error');
    if (rutinas.includes(nuevaRutina.trim())) return showToast('Esta rutina ya existe', 'error');
    setRutinas([...rutinas, nuevaRutina.trim()]);
    showToast('Nueva rutina creada', 'success');
    setNuevaRutina('');
  };

  const handleEliminar = (rutinaAEliminar) => {
    if (window.confirm(`¿Seguro que deseas eliminar la rutina "${rutinaAEliminar}"?`)) {
      setRutinas(rutinas.filter(r => r !== rutinaAEliminar));
      showToast('Rutina eliminada', 'success');
    }
  };

  return (
    <div className="page-container">
      <h2 className="section-title text-center">Catálogo de Rutinas</h2>
      <div className="form-card mx-auto" style={{ marginBottom: '2rem' }}>
        <form onSubmit={handleCrear} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: '200px' }}>
            <label style={{ marginTop: 0 }}>Crear Nueva Rutina:</label>
            <input type="text" placeholder="Ej: Rutina de Espalda" value={nuevaRutina} onChange={e => setNuevaRutina(e.target.value)} />
          </div>
          <button type="submit" className="btn-primary" style={{ height: '45px', marginBottom: '1rem' }}>+ Añadir</button>
        </form>
      </div>
      <div className="tabla-container">
        <table>
          <thead><tr><th>Nombre de la Rutina</th><th>Acciones</th></tr></thead>
          <tbody>
            {rutinas.map((r, index) => (
              <tr key={index}>
                <td data-label="Rutina" style={{ fontWeight: 'bold' }}>{r}</td>
                <td data-label="Acciones">
                  <button onClick={() => handleEliminar(r)} className="btn-accent" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}