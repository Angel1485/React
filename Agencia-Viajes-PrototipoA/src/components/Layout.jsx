import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';

// Componentes de Iconos SVG (Profesionales y ligeros)
const IconDashboard = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7"></rect>
    <rect x="14" y="3" width="7" height="7"></rect>
    <rect x="14" y="14" width="7" height="7"></rect>
    <rect x="3" y="14" width="7" height="7"></rect>
  </svg>
);

const IconReservas = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
    <polyline points="14 2 14 8 20 8"></polyline>
    <line x1="16" y1="13" x2="8" y2="13"></line>
    <line x1="16" y1="17" x2="8" y2="17"></line>
    <polyline points="10 9 9 9 8 9"></polyline>
  </svg>
);

const IconNuevaReserva = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="12" y1="8" x2="12" y2="16"></line>
    <line x1="8" y1="12" x2="16" y2="12"></line>
  </svg>
);

const IconPago = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect>
    <line x1="1" y1="10" x2="23" y2="10"></line>
  </svg>
);

const IconLogout = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
    <polyline points="16 17 21 12 16 7"></polyline>
    <line x1="21" y1="12" x2="9" y2="12"></line>
  </svg>
);


export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [menuOpen, setMenuOpen] = useState(false); // Móvil
  const [isCollapsed, setIsCollapsed] = useState(false); // Escritorio

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <div className={`app-layout ${isCollapsed ? 'sidebar-collapsed' : ''}`}>
      <header className="topbar">
        <div className="topbar-left">
          <button className="menu-toggle mobile-only" onClick={() => setMenuOpen(!menuOpen)}>
            Menu
          </button>
          <button className="menu-toggle desktop-only" onClick={() => setIsCollapsed(!isCollapsed)}>
            {isCollapsed ? '»' : '«'}
          </button>
          <h1>Aviatur Prototipo</h1>
        </div>
        <span className="user-role">{user?.email}</span>
      </header>

      <div className="main-wrapper">
        <aside className={`sidebar ${menuOpen ? 'open' : ''}`}>
          <nav>
            <Link to="/app/dashboard" className={isActive('/app/dashboard')} onClick={() => setMenuOpen(false)}>
              <span className="icon"><IconDashboard /></span> 
              <span className="text">Dashboard</span>
            </Link>
            
            <Link to="/app/reservas" className={isActive('/app/reservas')} onClick={() => setMenuOpen(false)}>
              <span className="icon"><IconReservas /></span> 
              <span className="text">Mis Reservas</span>
            </Link>
            
            <Link to="/app/reservas/nueva" className={isActive('/app/reservas/nueva')} onClick={() => setMenuOpen(false)}>
              <span className="icon"><IconNuevaReserva /></span> 
              <span className="text">Nueva Reserva</span>
            </Link>
            
            <Link to="/app/pago" className={isActive('/app/pago')} onClick={() => setMenuOpen(false)}>
              <span className="icon"><IconPago /></span> 
              <span className="text">Simulador de Pago</span>
            </Link>
          </nav>
          
          <button onClick={handleLogout} className="btn-accent btn-block btn-logout">
            <span className="icon"><IconLogout /></span>
            <span className="text">Cerrar Sesión</span>
          </button>
        </aside>

        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}