import { useState } from 'react';
import { useToast } from '../../context/ToastContext';

export default function WhatsAppDescuentos() {
  const [mensaje, setMensaje] = useState('¡Hola! Trae a un amigo y obtén 20% de descuento. 💪');
  const { showToast } = useToast();

  const handleEnviar = (e) => {
    e.preventDefault();
    showToast('Mensaje masivo enviado a 124 clientes', 'success');
  };

  return (
    <div>
      <h2 className="section-title">Campañas de WhatsApp</h2>
      <div className="form-card">
        <label>Mensaje masivo:</label>
        <textarea rows="4" value={mensaje} onChange={e => setMensaje(e.target.value)} />
        <button className="btn-primary" onClick={handleEnviar}>Enviar a clientes</button>
      </div>
    </div>
  );
}