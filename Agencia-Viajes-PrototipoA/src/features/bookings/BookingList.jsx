import { useLocalStorage } from '../../hooks/useLocalStorage';
import { Link } from 'react-router-dom';
import { useToast } from '../../context/ToastContext';

export default function BookingList() {
  const [bookings, setBookings] = useLocalStorage('agency_bookings', []);
  const { showToast } = useToast();

  const eliminarReserva = (id) => {
    setBookings(bookings.filter(b => b.id !== id));
    showToast('Reserva cancelada correctamente.', 'success');
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Mis Reservas</h2>
        <Link to="/app/reservas/nueva" className="btn-primary">Nueva Reserva</Link>
      </div>

      {bookings.length === 0 ? (
        <p className="empty-state">No tienes reservas activas. ¡Anímate a viajar!</p>
      ) : (
        <div className="booking-grid">
          {bookings.map(reserva => (
            <div key={reserva.id} className="booking-card">
              <h3>{reserva.destino}</h3>
              <p><strong>Fecha:</strong> {reserva.fecha}</p>
              <p><strong>Pasajeros:</strong> {reserva.pasajeros}</p>
              <p><strong>Total:</strong> ${reserva.total.toFixed(2)}</p>
              <p className={`status ${reserva.estado.includes('Pagado') ? 'paid' : 'pending'}`}>
                {reserva.estado}
              </p>
              
              <div className="card-actions">
                {!reserva.estado.includes('Pagado') && (
                  <Link to="/app/pago" className="btn-primary">Pagar ahora</Link>
                )}
                <button onClick={() => eliminarReserva(reserva.id)} className="btn-accent">
                  Cancelar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}