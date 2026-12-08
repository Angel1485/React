import { useState } from 'react';
import { useToast } from '../../context/ToastContext';

export default function ValidarQR() {
  const [validando, setValidando] = useState(false);
  const [resultado, setResultado] = useState(null);
  const { showToast } = useToast();

  const simularEscaneo = () => {
    setValidando(true);
    setResultado(null);
    setTimeout(() => {
      setValidando(false);
      const esValido = Math.random() > 0.1;
      if (esValido) {
        setResultado({ status: 'ok', msg: 'Acceso Permitido.', nombre: 'Carlos Ruiz' });
        showToast('Acceso Autorizado', 'success');
      } else {
        setResultado({ status: 'error', msg: 'Membresía Vencida.' });
        showToast('Acceso Denegado', 'error');
      }
    }, 1500);
  };

  return (
    <div>
      <h2 className="section-title">Validar Acceso (Admin)</h2>
      <div className="qr-box">
        <p>Simula la cámara para escanear el QR del cliente.</p>
        <button className="btn-primary" onClick={simularEscaneo} disabled={validando}>
          {validando ? 'Escaneando...' : '📷 Escanear QR'}
        </button>
        {resultado && (
          <div className={`result-box ${resultado.status}`}>
            <h3>{resultado.status === 'ok' ? '✅' : '❌'} {resultado.msg}</h3>
            {resultado.nombre && <p>Cliente: {resultado.nombre}</p>}
          </div>
        )}
      </div>
    </div>
  );
}