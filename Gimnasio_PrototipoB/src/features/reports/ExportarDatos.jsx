import { useToast } from '../../context/ToastContext';

export default function ExportarDatos() {
  const { showToast } = useToast();

  const descargarCSV = () => {
    const csvContent = "data:text/csv;charset=utf-8,Nombre,Email,Membresia\nCarlos Ruiz,carlos@mail.com,Premium\nAna Gomez,ana@mail.com,VIP";
    const link = document.createElement("a");
    link.setAttribute("href", encodeURI(csvContent));
    link.setAttribute("download", "clientes_gimnasio.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Archivo CSV descargado exitosamente', 'success');
  };

  return (
    <div>
      <h2 className="section-title">Exportar Base de Datos</h2>
      <div className="form-card">
        <p>Descarga el listado de clientes en CSV.</p>
        <button className="btn-primary" onClick={descargarCSV}>📥 Descargar CSV</button>
      </div>
    </div>
  );
}