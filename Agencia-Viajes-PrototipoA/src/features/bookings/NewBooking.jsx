import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { useToast } from '../../context/ToastContext';

const DESTINOS = [
  { id: 1, nombre: 'Cancún', precio: 450 },
  { id: 2, nombre: 'París', precio: 890 },
  { id: 3, nombre: 'Tokio', precio: 1200 },
  { id: 4, nombre: 'Nueva York', precio: 750 },
  { id: 5, nombre: 'Roma', precio: 680 },
  { id: 6, nombre: 'Río de Janeiro', precio: 520 },
];

export default function NewBooking() {
  const [destino, setDestino] = useState('');
  const [pasajeros, setPasajeros] = useState(1);
  const [fecha, setFecha] = useState('');
  const [bookings, setBookings] = useLocalStorage('agency_bookings', []);
  const { showToast } = useToast();
  const navigate = useNavigate();

  const destinoSeleccionado = DESTINOS.find(d => d.id === Number(destino));
  const total = destinoSeleccionado ? destinoSeleccionado.precio * pasajeros : 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!destino || !fecha) {
      showToast('Por favor selecciona un destino y una fecha', 'error');
      return;
    }
    const nueva = {
      id: Date.now(),
      destino: destinoSeleccionado.nombre,
      pasajeros,
      fecha,
      total,
      estado: 'Pendiente de pago',
    };
    setBookings([...bookings, nueva]);
    showToast('Reserva creada. Ahora puedes proceder al pago.', 'success');
    navigate('/app/reservas');
  };

  return (
    <div>
      <h2>Nueva Reserva</h2>
      <form onSubmit={handleSubmit} className="booking-form form-card">
        <label>Destino:</label>
        <select value={destino} onChange={e => setDestino(e.target.value)}>
          <option value="">Selecciona un destino</option>
          {DESTINOS.map(d => (
            <option key={d.id} value={d.id}>{d.nombre} - ${d.precio}</option>
          ))}
        </select>

        <label>Pasajeros:</label>
        <input type="number" min="1" value={pasajeros} onChange={e => setPasajeros(Number(e.target.value))} />

        <label>Fecha de viaje:</label>
        <input type="date" value={fecha} onChange={e => setFecha(e.target.value)} />

        {destinoSeleccionado && (
          <div className="total-box">
            <strong>Total estimado: ${total.toFixed(2)}</strong>
          </div>
        )}

        <button type="submit" className="btn-primary btn-block">Crear Reserva</button>
      </form>
    </div>
  );
}