import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { useToast } from '../../context/ToastContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [users] = useLocalStorage('gym_users', []);
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    const userFound = users.find(u => u.email === email && u.password === password);
    
    if (userFound || (email && password.length >= 6)) {
      const result = login(email, password);
      if (result.ok) {
        showToast(`Bienvenido de nuevo, ${result.user.name}`, 'success');
        navigate('/dashboard');
      }
    } else {
      setError('Credenciales inválidas.');
      showToast('Error al iniciar sesión', 'error');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Gimnasio_PrototipoB</h2>
        <p className="auth-subtitle">Ingresa a tu cuenta</p>
        
        <form onSubmit={handleSubmit}>
          <input type="email" placeholder="Correo electrónico" value={email} onChange={e => setEmail(e.target.value)} required />
          <input type="password" placeholder="Contraseña" value={password} onChange={e => setPassword(e.target.value)} required />
          {error && <span className="error-msg">{error}</span>}
          <button type="submit" className="btn-primary">Entrar</button>
        </form>
        
        <p className="auth-hint" style={{ marginTop: '1.5rem' }}>
          ¿No tienes cuenta? <Link to="/register" style={{ color: '#38bdf8', fontWeight: 'bold' }}>Regístrate aquí</Link>
        </p>
      </div>
    </div>
  );
}