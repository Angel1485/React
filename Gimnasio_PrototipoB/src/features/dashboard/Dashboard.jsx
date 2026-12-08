import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h2>Hola, {user?.name} 👋</h2>
        <p>Bienvenido al panel de control del Gimnasio</p>
      </header>

      {isAdmin ? (
        <>
          <h3 className="section-title">Panel de Administración</h3>
          <div className="stats-grid">
            <div className="stat-card admin-card">
              <h4>Miembros Activos</h4>
              <p className="stat-number">124</p>
            </div>
            <div className="stat-card admin-card">
              <h4>Ingresos del Mes</h4>
              <p className="stat-number">$3,450</p>
            </div>
            <div className="stat-card admin-card">
              <h4>Rutinas Asignadas</h4>
              <p className="stat-number">89</p>
            </div>
          </div>
          <div className="quick-actions">
            <Link to="/qr/validar" className="action-btn">✅ Validar QR de Acceso</Link>
            <Link to="/entrenamiento/asignar" className="action-btn">📋 Asignar Entrenamiento</Link>
            <Link to="/exportar" className="action-btn">📊 Exportar Datos</Link>
          </div>
        </>
      ) : (
        <>
          <h3 className="section-title">Mi Espacio</h3>
          <div className="stats-grid">
            <div className="stat-card client-card">
              <h4>Mi Membresía</h4>
              <p className="stat-detail">Plan Premium</p>
              <p className="stat-small">Vence en 15 días</p>
            </div>
            <div className="stat-card client-card">
              <h4>Mi Rutina</h4>
              <p className="stat-detail">Hipertrofia - Fase 1</p>
              <Link to="/entrenamiento/rutina" className="btn-link">Ver rutina →</Link>
            </div>
            <div className="stat-card client-card">
              <h4>Acceso Rápido</h4>
              <p className="stat-small">Muestra tu QR en recepción</p>
              <Link to="/qr/generar" className="btn-link">Generar QR →</Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}