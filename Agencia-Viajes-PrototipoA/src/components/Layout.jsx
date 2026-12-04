import { Outlet, Link, useNavigate, useLocation  } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation(); // Para saber en qué página estamos
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/'); // Redirige directamente al Home
  };

    // Función para saber si un enlace está activo
  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <div className="app-layout">
      <header className="topbar">
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          ☰ Menú
        </button>
        <h1>Aviatur Prototipo</h1>
        <span className="user-email">{user?.email}</span>
      </header>

      <div className="main-wrapper">
        <aside className={`sidebar ${menuOpen ? 'open' : ''}`}>
          <nav>
            {/* Rutas actualizadas con el prefijo /app */}
            <Link to="/app/dashboard" onClick={() => setMenuOpen(false)}>📊 Dashboard</Link>
            <Link to="/app/reservas" onClick={() => setMenuOpen(false)}>📋 Mis Reservas</Link>
            <Link to="/app/reservas/nueva" onClick={() => setMenuOpen(false)}>✈️ Nueva Reserva</Link>
            <Link to="/app/pago" onClick={() => setMenuOpen(false)}>💳 Simulador de Pago</Link>
          </nav>
          <button onClick={handleLogout} className="btn-logout">Cerrar Sesión</button>
        </aside>

        <main className="content">
          <Outlet />
        </main>
      </div>

      {/* NUEVO: Barra de Navegación Inferior para Móviles */}
      <nav className="mobile-bottom-nav">
        <Link to="/app/dashboard" className={isActive('/app/dashboard')}>
          <span className="nav-icon">📊</span>
          <span>Inicio</span>
        </Link>
        <Link to="/app/reservas" className={isActive('/app/reservas')}>
          <span className="nav-icon">📋</span>
          <span>Reservas</span>
        </Link>
        <Link to="/app/reservas/nueva" className={isActive('/app/reservas/nueva')}>
          <span className="nav-icon">✈️</span>
          <span>Reservar</span>
        </Link>
        <Link to="/app/pago" className={isActive('/app/pago')}>
          <span className="nav-icon">💳</span>
          <span>Pagar</span>
        </Link>
      </nav>

    </div>
  );
}