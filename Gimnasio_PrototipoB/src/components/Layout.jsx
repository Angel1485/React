import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';

// ==========================================
// ICONOS SVG
// ==========================================
const IconDashboard = () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>);
const IconPerfil = () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>);
const IconClientes = () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>);
const IconReporte = () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>);
const IconAuditoria = () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>);
const IconEntrenamiento = () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 5v14"></path><path d="M18 5v14"></path><path d="M6 9h12"></path><path d="M6 15h12"></path></svg>);
const IconQR = () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>);
const IconMembresia = () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line></svg>);
const IconLogout = () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>);

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleLogout = () => { logout(); navigate('/login'); };
  const isActive = (path) => location.pathname === path ? 'active' : '';

  // 🔥 LA SOLUCIÓN: Normalizamos el rol aquí para que nunca falle
  const userRole = user?.role ? user.role.toLowerCase().trim() : 'client';

  return (
    <div className={`app-layout ${isCollapsed ? 'sidebar-collapsed' : ''}`}>
      <header className="topbar">
        <div className="topbar-left">
          <button className="menu-toggle mobile-only" onClick={() => setMenuOpen(!menuOpen)}>☰ Menú</button>
          <button className="menu-toggle desktop-only" onClick={() => setIsCollapsed(!isCollapsed)}>{isCollapsed ? '»' : '«'}</button>
          <h1>Gimnasio_PrototipoB</h1>
        </div>
        <span className="user-role">{userRole.toUpperCase()}</span>
      </header>

      <div className="main-wrapper">
        {menuOpen && <div className="menu-overlay" onClick={() => setMenuOpen(false)}></div>}
        
        <aside className={`sidebar ${menuOpen ? 'open' : ''}`}>
          <nav>
            <Link to="/dashboard" className={isActive('/dashboard')} onClick={() => setMenuOpen(false)}>
              <span className="icon"><IconDashboard /></span> <span className="text">Dashboard</span>
            </Link>
            <Link to="/perfil" className={isActive('/perfil')} onClick={() => setMenuOpen(false)}>
              <span className="icon"><IconPerfil /></span> <span className="text">Mi Perfil</span>
            </Link>

            {/* ====== MENÚ ADMIN ====== */}
            {userRole === 'admin' && (
              <>
                <div className="admin-divider"><span className="text">Administración</span></div>
                <Link to="/admin/clientes" className={isActive('/admin/clientes')} onClick={() => setMenuOpen(false)}>
                  <span className="icon"><IconClientes /></span> <span className="text">Gestión Clientes</span>
                </Link>
                <Link to="/admin/entrenadores" className={isActive('/admin/entrenadores')} onClick={() => setMenuOpen(false)}>
                  <span className="icon"><IconEntrenamiento /></span> <span className="text">Gestión Entrenadores</span>
                </Link>
                <Link to="/admin/rutinas" className={isActive('/admin/rutinas')} onClick={() => setMenuOpen(false)}>
                  <span className="icon"><IconReporte /></span> <span className="text">Catálogo Rutinas</span>
                </Link>
                <Link to="/admin/asignar-entrenador" className={isActive('/admin/asignar-entrenador')} onClick={() => setMenuOpen(false)}>
                  <span className="icon"><IconEntrenamiento /></span> <span className="text">Asignar Rutina</span>
                </Link>
                <Link to="/qr/validar" className={isActive('/qr/validar')} onClick={() => setMenuOpen(false)}>
                  <span className="icon"><IconQR /></span> <span className="text">Validar QR</span>
                </Link>
                <Link to="/exportar" className={isActive('/exportar')} onClick={() => setMenuOpen(false)}>
                  <span className="icon"><IconReporte /></span> <span className="text">Exportar Datos</span>
                </Link>
                <Link to="/reportes/ventas" className={isActive('/reportes/ventas')} onClick={() => setMenuOpen(false)}>
                  <span className="icon"><IconReporte /></span> <span className="text">Reporte Ventas</span>
                </Link>
                <Link to="/auditoria" className={isActive('/auditoria')} onClick={() => setMenuOpen(false)}>
                  <span className="icon"><IconAuditoria /></span> <span className="text">Auditoría</span>
                </Link>
                <Link to="/reportes/general" className={isActive('/reportes/general')} onClick={() => setMenuOpen(false)}>
                  <span className="icon"><IconReporte /></span> <span className="text">Reporte General</span>
                </Link>
              </>
            )}

            {/* ====== MENÚ ENTRENADOR ====== */}
            {userRole === 'trainer' && (
              <>
                <div className="admin-divider"><span className="text">Entrenador</span></div>
                <Link to="/entrenamiento/asignar" className={isActive('/entrenamiento/asignar')} onClick={() => setMenuOpen(false)}>
                  <span className="icon"><IconEntrenamiento /></span> <span className="text">Mis Clientes y Rutinas</span>
                </Link>
              </>
            )}

            {/* ====== MENÚ CLIENTE ====== */}
            {userRole === 'client' && (
              <>
                <Link to="/membresias" className={isActive('/membresias')} onClick={() => setMenuOpen(false)}>
                  <span className="icon"><IconMembresia /></span> <span className="text">Membresías</span>
                </Link>
                <Link to="/entrenamiento/rutina" className={isActive('/entrenamiento/rutina')} onClick={() => setMenuOpen(false)}>
                  <span className="icon"><IconEntrenamiento /></span> <span className="text">Mi Rutina</span>
                </Link>
                <Link to="/qr/generar" className={isActive('/qr/generar')} onClick={() => setMenuOpen(false)}>
                  <span className="icon"><IconQR /></span> <span className="text">Mi QR</span>
                </Link>
              </>
            )}
          </nav>
          
          <button onClick={handleLogout} className="btn-accent btn-block btn-logout">
            <span className="icon"><IconLogout /></span><span className="text">Cerrar Sesión</span>
          </button>
        </aside>

        <main className="content">
          <Outlet />
        </main>
      </div>

      {/* ====== BARRA INFERIOR MÓVIL ====== */}
      <nav className="mobile-bottom-nav">
        <Link to="/dashboard" className={isActive('/dashboard')}>
          <span className="nav-icon"><IconDashboard /></span>
          <span>Inicio</span>
        </Link>
        
        {userRole === 'client' && (
          <>
            <Link to="/entrenamiento/rutina" className={isActive('/entrenamiento/rutina')}>
              <span className="nav-icon"><IconEntrenamiento /></span>
              <span>Rutina</span>
            </Link>
            <Link to="/qr/generar" className={isActive('/qr/generar')}>
              <span className="nav-icon"><IconQR /></span>
              <span>QR</span>
            </Link>
          </>
        )}
        
        {userRole === 'admin' && (
          <>
            <Link to="/admin/clientes" className={isActive('/admin/clientes')}>
              <span className="nav-icon"><IconClientes /></span>
              <span>Clientes</span>
            </Link>
            <Link to="/admin/entrenadores" className={isActive('/admin/entrenadores')}>
              <span className="nav-icon"><IconEntrenamiento /></span>
              <span>Entrenadores</span>
            </Link>
          </>
        )}
        
        {userRole === 'trainer' && (
          <Link to="/entrenamiento/asignar" className={isActive('/entrenamiento/asignar')}>
            <span className="nav-icon"><IconEntrenamiento /></span>
            <span>Mis Clientes</span>
          </Link>
        )}

        <Link to="/perfil" className={isActive('/perfil')}>
          <span className="nav-icon"><IconPerfil /></span>
          <span>Perfil</span>
        </Link>
      </nav>
    </div>
  );
}