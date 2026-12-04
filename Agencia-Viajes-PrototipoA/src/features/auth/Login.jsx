import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useLocalStorage } from '../../hooks/useLocalStorage';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [users] = useLocalStorage('agency_users', []);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Validación simulada contra los usuarios registrados
    const userFound = users.find(u => u.email === email && u.password === password);

    if (userFound) {
      const result = login(email, password);
      if (result.ok) navigate('/app/dashboard');
    } else {
      setError('Email o contraseña incorrectos. Verifica tus datos o regístrate.');
    }
  };

  return (
    <div className="auth-container">
      <h2>Iniciar Sesión</h2>
      <p className="auth-subtitle">Bienvenido a tu Agencia de Viajes</p>
      
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
        
        {error && <span className="error">{error}</span>}

        <button type="submit">Entrar</button>
      </form>
      
      <p className="auth-link">
        ¿No tienes cuenta? <Link to="/register">Regístrate aquí</Link>
      </p>

      {/* NUEVO: Botón para volver al Home */}
      <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
        <Link to="/" style={{ color: '#777', fontSize: '0.9rem', textDecoration: 'none' }}>
          ← Volver al inicio
        </Link>
      </div>

    </div>
    
  );
}