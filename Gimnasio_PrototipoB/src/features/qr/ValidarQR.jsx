import { useState } from 'react';

export default function ValidarQR() {
  const [validando, setValidando] = useState(false);
  const [resultado, setResultado] = useState(null);

  const simularEscaneo = () => {
    setValidando(true);
    setResultado(null);
    setTimeout(() => {
      setValidando(false);
      const esValido = Math.random() > 0.1;
      setResultado(esValido ? { status: 'ok', msg: 'Acceso Permitido.', nombre: 'Carlos Ruiz' } : { status: 'error', msg: 'Membresía Vencida.' });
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