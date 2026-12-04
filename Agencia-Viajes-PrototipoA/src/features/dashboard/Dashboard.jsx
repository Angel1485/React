import { useAuth } from '../../context/AuthContext';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { user } = useAuth();
  const [bookings] = useLocalStorage('agency_bookings', []);

  const totalGastado = bookings.reduce((sum, b) => sum + (b.total || 0), 0);

  return (
    <div>
      <div className="dashboard-header">
        <h2>Hola, {user?.name} 👋</h2>
        <p>¿A dónde quieres viajar hoy?</p>
        <Link to="/app/reservas/nueva" className="btn-primary" style={{ marginTop: '1rem', display: 'inline-block' }}>
          + Nueva Reserva
        </Link>
      </div>

      {/* Tarjetas de Estadísticas Visuales */}
      <div className="stats-grid">
        <div className="stat-card visual">
          <div className="stat-icon">✈️</div>
          <div>
            <h3>Reservas</h3>
            <p className="stat-number">{bookings.length}</p>
          </div>
        </div>
        <div className="stat-card visual">
          <div className="stat-icon">💰</div>
          <div>
            <h3>Total Gastado</h3>
            <p className="stat-number">${totalGastado.toFixed(2)}</p>
          </div>
        </div>
        <div className="stat-card visual">
          <div className="stat-icon">🌍</div>
          <div>
            <h3>Destinos</h3>
            <p className="stat-number">6</p>
          </div>
        </div>
      </div>

      {/* Sección de Inspiración Visual */}
      <h3 style={{ marginTop: '2.5rem', marginBottom: '1rem', color: '#16213e' }}>Inspírate para tu próximo viaje</h3>
      <div className="inspiration-grid">
        <div className="inspiration-card" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80')` }}>
          <div className="inspiration-overlay">
            <h4>Playas Paradisíacas</h4>
            <Link to="/app/reservas/nueva" className="btn-small-light">Reservar</Link>
          </div>
        </div>
        <div className="inspiration-card" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=800&q=80')` }}>
          <div className="inspiration-overlay">
            <h4>Ciudades Históricas</h4>
            <Link to="/app/reservas/nueva" className="btn-small-light">Reservar</Link>
          </div>
        </div>
        <div className="inspiration-card" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80')` }}>
          <div className="inspiration-overlay">
            <h4>Aventura y Naturaleza</h4>
            <Link to="/app/reservas/nueva" className="btn-small-light">Reservar</Link>
          </div>
        </div>
      </div>
    </div>
  );
}