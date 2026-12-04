import { useLocalStorage } from '../../hooks/useLocalStorage';
import { Link } from 'react-router-dom';

export default function BookingList() {
  const [bookings, setBookings] = useLocalStorage('agency_bookings', []);

  const eliminarReserva = (id) => {
    if (window.confirm('¿Estás seguro de que deseas cancelar esta reserva?')) {
      setBookings(bookings.filter(b => b.id !== id));
      alert('Reserva cancelada correctamente.');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Mis Reservas</h2>
        <Link to="/app/reservas/nueva" className="btn-primary">+ Nueva Reserva</Link>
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
                  <Link to="/app/pago" className="btn-small">Pagar ahora</Link>
                )}
                <button onClick={() => eliminarReserva(reserva.id)} className="btn-danger">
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