import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <div className={`app-layout ${isCollapsed ? 'sidebar-collapsed' : ''}`}>
      <header className="topbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button className="menu-toggle mobile-only" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
          <button className="menu-toggle desktop-only" onClick={() => setIsCollapsed(!isCollapsed)}>
            {isCollapsed ? '▶' : '◀'}
          </button>
          <h1>Gimnasio_PrototipoB</h1>
        </div>
        <span className="user-role">{user?.role === 'admin' ? '👑 Admin' : '💪 Cliente'}</span>
      </header>

      <div className="main-wrapper">
        <aside className={`sidebar ${menuOpen ? 'open' : ''}`}>
          <nav>
            <Link to="/dashboard" className={isActive('/dashboard')} onClick={() => setMenuOpen(false)}>
              <span className="icon">📊</span> <span className="text">Dashboard</span>
            </Link>
            <Link to="/perfil" className={isActive('/perfil')} onClick={() => setMenuOpen(false)}>
              <span className="icon">👤</span> <span className="text">Mi Perfil</span>
            </Link>

            {user?.role === 'admin' && (
              <>
                <div className="admin-divider"><span className="text">Gestión Admin</span></div>
                <Link to="/admin/clientes" className={isActive('/admin/clientes')} onClick={() => setMenuOpen(false)}>
                  <span className="icon">👥</span> <span className="text">Clientes</span>
                </Link>
                <Link to="/entrenamiento/asignar" className={isActive('/entrenamiento/asignar')} onClick={() => setMenuOpen(false)}>
                  <span className="icon">📋</span> <span className="text">Asignar Rutinas</span>
                </Link>
                <Link to="/qr/validar" className={isActive('/qr/validar')} onClick={() => setMenuOpen(false)}>
                  <span className="icon">✅</span> <span className="text">Validar QR</span>
                </Link>
                <Link to="/whatsapp" className={isActive('/whatsapp')} onClick={() => setMenuOpen(false)}>
                  <span className="icon">💬</span> <span className="text">WhatsApp</span>
                </Link>
                <Link to="/exportar" className={isActive('/exportar')} onClick={() => setMenuOpen(false)}>
                  <span className="icon">📊</span> <span className="text">Exportar Datos</span>
                </Link>
              </>
            )}

            {user?.role === 'client' && (
              <>
                <Link to="/entrenamiento/rutina" className={isActive('/entrenamiento/rutina')} onClick={() => setMenuOpen(false)}>
                  <span className="icon">🏋️</span> <span className="text">Mi Rutina</span>
                </Link>
                <Link to="/qr/generar" className={isActive('/qr/generar')} onClick={() => setMenuOpen(false)}>
                  <span className="icon">📱</span> <span className="text">Mi QR</span>
                </Link>
                <Link to="/membresias" className={isActive('/membresias')} onClick={() => setMenuOpen(false)}>
                  <span className="icon">💳</span> <span className="text">Membresías</span>
                </Link>
                <Link to="/informe-pago" className={isActive('/informe-pago')} onClick={() => setMenuOpen(false)}>
                  <span className="icon">🧾</span> <span className="text">Mis Recibos</span>
                </Link>
              </>
            )}
          </nav>
          <button onClick={handleLogout} className="btn-logout">
            <span className="icon">🚪</span> <span className="text">Cerrar Sesión</span>
          </button>
        </aside>

        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}