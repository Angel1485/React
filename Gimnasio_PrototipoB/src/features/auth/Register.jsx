import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { useToast } from '../../context/ToastContext';

export default function Register() {
  const [form, setForm] = useState({ email: '', password: '', confirm: '', role: 'client' });
  const [errors, setErrors] = useState({});
  const [users, setUsers] = useLocalStorage('gym_users', []);
  const { showToast } = useToast();
  const navigate = useNavigate();

  const validate = () => {
    const errs = {};
    const emailLimpio = form.email.trim().toLowerCase();

    if (!/\S+@\S+\.\S+/.test(emailLimpio)) errs.email = 'Email inválido';
    if (form.password.length < 6) errs.password = 'Mínimo 6 caracteres';
    if (form.password !== form.confirm) errs.confirm = 'Las contraseñas no coinciden';
    if (users.some(u => u.email.trim().toLowerCase() === emailLimpio)) errs.email = 'Este correo ya está registrado';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    
    if (Object.keys(errs).length === 0) {
      // Guardamos el rol en minúsculas puras: 'client', 'trainer' o 'admin'
      const nuevoUsuario = { 
        email: form.email.trim().toLowerCase(), 
        password: form.password, 
        role: form.role.toLowerCase() 
      };
      
      setUsers([...users, nuevoUsuario]);
      showToast(`Cuenta de ${form.role} creada con éxito`, 'success');
      navigate('/login');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Crear Cuenta</h2>
        <p className="auth-subtitle">Regístrate en Gimnasio_PrototipoB</p>
        
        <form onSubmit={handleSubmit}>
          <input type="email" placeholder="Correo electrónico" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          {errors.email && <span className="error-msg">{errors.email}</span>}

          <input type="password" placeholder="Contraseña" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
          {errors.password && <span className="error-msg">{errors.password}</span>}

          <input type="password" placeholder="Confirmar Contraseña" value={form.confirm} onChange={e => setForm({ ...form, confirm: e.target.value })} />
          {errors.confirm && <span className="error-msg">{errors.confirm}</span>}

          <label style={{ fontSize: '0.9rem', color: '#64748b', marginTop: '0.5rem' }}>Tipo de cuenta:</label>
          <select 
            value={form.role} 
            onChange={e => setForm({ ...form, role: e.target.value })}
            style={{ padding: '0.85rem', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '1rem', marginBottom: '1rem' }}
          >
            <option value="client">Cliente</option>
            <option value="trainer">Entrenador</option>
            <option value="admin">Administrador</option>
          </select>

          <button type="submit" className="btn-primary btn-block">Registrarse</button>
        </form>
        
        <p className="auth-hint" style={{ marginTop: '1.5rem' }}>
          ¿Ya tienes cuenta? <Link to="/login" style={{ color: '#38bdf8', fontWeight: 'bold' }}>Inicia sesión</Link>
        </p>
      </div>
    </div>
  );
}