import { useState } from 'react';

export default function ReporteGeneral() {
  const [modulo, setModulo] = useState('clientes');

  return (
    <div>
      <h2 className="section-title">Reportes Generales del Sistema</h2>
      <div className="dashboard-filters" style={{ marginBottom: '1rem' }}>
        <select value={modulo} onChange={e => setModulo(e.target.value)}>
          <option value="clientes">Módulo de Clientes</option>
          <option value="entrenamientos">Módulo de Entrenamientos</option>
        </select>
      </div>

      <div className="tabla-container">
        {modulo === 'clientes' && (
          <table>
            <thead><tr><th>Cliente</th><th>Membresía</th><th>Estado</th></tr></thead>
            <tbody>
              <tr><td>juan</td><td>Premium</td><td>Activo</td></tr>
              <tr><td>ana</td><td>VIP</td><td>Activo</td></tr>
            </tbody>
          </table>
        )}
        {modulo === 'entrenamientos' && (
          <table>
            <thead><tr><th>Rutina</th><th>Asignada a</th><th>Estado</th></tr></thead>
            <tbody>
              <tr><td>Hipertrofia</td><td>juan</td><td>Aceptada</td></tr>
              <tr><td>Pérdida Grasa</td><td>ana</td><td>Pendiente</td></tr>
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}