import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.');
      return;
    }

    const result = login(email, password);

    if (result.ok) {
      showToast(`Bienvenido, ${result.user.name}`, 'success');
      navigate('/dashboard');
    } else {
      // Aquí se mostrará el mensaje si el usuario no está registrado
      setError(result.error);
      showToast('Error al iniciar sesión', 'error');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Gimnasio_PrototipoB</h2>
        <p className="auth-subtitle">Ingresa a tu cuenta</p>
        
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
          
          {error && <span className="error-msg">{error}</span>}

          <button type="submit" className="btn-primary btn-block">Entrar</button>
        </form>
        
        <p className="auth-hint" style={{ marginTop: '1.5rem' }}>
          ¿No tienes cuenta? <Link to="/register" style={{ color: '#38bdf8', fontWeight: 'bold' }}>Regístrate aquí</Link>
        </p>
      </div>
    </div>
  );
}