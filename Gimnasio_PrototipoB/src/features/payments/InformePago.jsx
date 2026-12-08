export default function InformePago() {
  const recibos = [
    { id: 'REC-001', fecha: '01/05/2024', monto: 49.99, estado: 'Pagado' },
    { id: 'REC-002', fecha: '01/04/2024', monto: 49.99, estado: 'Pagado' },
  ];

  return (
    <div>
      <h2 className="section-title">Mis Recibos</h2>
      <div className="tabla-container">
        <table>
          <thead><tr><th>ID</th><th>Fecha</th><th>Monto</th><th>Estado</th></tr></thead>
          <tbody>
            {recibos.map(r => (
              <tr key={r.id}><td>{r.id}</td><td>{r.fecha}</td><td>${r.monto}</td><td><span className="badge-paid">{r.estado}</span></td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}