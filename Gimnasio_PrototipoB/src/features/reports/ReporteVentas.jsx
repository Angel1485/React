import { useState } from 'react';

export default function ReporteVentas() {
  const [filtro, setFiltro] = useState('todos');

  const ventas = [
    { id: 1, fecha: '2024-05-01', cliente: 'juan', plan: 'Premium', monto: 49.99 },
    { id: 2, fecha: '2024-05-02', cliente: 'ana', plan: 'VIP', monto: 89.99 },
    { id: 3, fecha: '2024-05-03', cliente: 'pedro', plan: 'Básico', monto: 29.99 },
  ];

  const ventasFiltradas = filtro === 'todos' ? ventas : ventas.filter(v => v.plan.toLowerCase() === filtro.toLowerCase());

  return (
    <div>
      <h2 className="section-title">Reporte de Ventas - Membresías</h2>
      <div className="dashboard-filters" style={{ marginBottom: '1rem' }}>
        <label>Filtrar por Plan: </label>
        <select value={filtro} onChange={e => setFiltro(e.target.value)}>
          <option value="todos">Todos los planes</option>
          <option value="premium">Premium</option>
          <option value="vip">VIP</option>
          <option value="básico">Básico</option>
        </select>
      </div>

      <div className="tabla-container">
        <table>
          <thead><tr><th>ID</th><th>Fecha</th><th>Cliente</th><th>Plan</th><th>Monto</th></tr></thead>
          <tbody>
            {ventasFiltradas.map(v => (
              <tr key={v.id}><td>{v.id}</td><td>{v.fecha}</td><td>{v.cliente}</td><td>{v.plan}</td><td>${v.monto}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}