import { useState } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';

export default function PaymentSimulator() {
  const [bookings, setBookings] = useLocalStorage('agency_bookings', []);
  const [selectedId, setSelectedId] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [procesando, setProcesando] = useState(false);

  const reserva = bookings.find(b => b.id === Number(selectedId));

  const handlePay = (e) => {
    e.preventDefault();
    if (!reserva) { alert('Selecciona una reserva'); return; }
    if (cardNumber.replace(/\s/g, '').length < 16) {
      alert('Ingresa un número de tarjeta válido (16 dígitos)');
      return;
    }

    setProcesando(true);
    setTimeout(() => {
      setBookings(prev =>
        prev.map(b => b.id === reserva.id ? { ...b, estado: 'Pagado ✅' } : b)
      );
      setProcesando(false);
      alert('¡Pago simulado exitoso! Tu reserva está confirmada.');
      setCardNumber('');
      setSelectedId('');
    }, 1500);
  };

  return (
    <div>
      <h2>Simulador de Pago</h2>
      <p className="warning">⚠️ Este es un simulador. No se procesan pagos reales.</p>

      <form onSubmit={handlePay} className="payment-form">
        <label>Selecciona tu reserva pendiente:</label>
        <select value={selectedId} onChange={e => setSelectedId(e.target.value)}>
          <option value="">— Elegir reserva —</option>
          {bookings.filter(b => b.estado !== 'Pagado ✅').map(b => (
            <option key={b.id} value={b.id}>
              {b.destino} — ${b.total} — {b.fecha}
            </option>
          ))}
        </select>

        {reserva && (
          <div className="payment-summary">
            <p>Destino: <strong>{reserva.destino}</strong></p>
            <p>Pasajeros: {reserva.pasajeros}</p>
            <p>Total a pagar: <strong>${reserva.total.toFixed(2)}</strong></p>
          </div>
        )}

        <label>Número de tarjeta (simulado):</label>
        <input
          placeholder="1234 5678 9012 3456"
          value={cardNumber}
          onChange={e => setCardNumber(e.target.value)}
          maxLength={19}
        />

        <button type="submit" disabled={procesando || !reserva}>
          {procesando ? 'Procesando...' : 'Pagar Ahora'}
        </button>
      </form>
    </div>
  );
}