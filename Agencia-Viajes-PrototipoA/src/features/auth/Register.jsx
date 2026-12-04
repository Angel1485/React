import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useLocalStorage } from '../../hooks/useLocalStorage';

export default function Register() {
  const [form, setForm] = useState({ email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [users, setUsers] = useLocalStorage('agency_users', []);
  const navigate = useNavigate();

  const validate = () => {
    const errs = {};
    if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Email inválido';
    if (form.password.length < 6) errs.password = 'Mínimo 6 caracteres';
    if (form.password !== form.confirm) errs.confirm = 'Las contraseñas no coinciden';
    if (users.some(u => u.email === form.email)) errs.email = 'Este email ya está registrado';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setUsers([...users, { email: form.email, password: form.password }]);
      alert('Cuenta creada exitosamente. Ahora puedes iniciar sesión.');
      navigate('/login');
    }
  };

  return (
    <div className="auth-container">
      <h2>Crear Cuenta</h2>
      <p className="auth-subtitle">Únete para empezar a viajar</p>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Email"
          value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })}
        />
        {errors.email && <span className="error">{errors.email}</span>}

        <input
          type="password"
          placeholder="Contraseña"
          value={form.password}
          onChange={e => setForm({ ...form, password: e.target.value })}
        />
        {errors.password && <span className="error">{errors.password}</span>}

        <input
          type="password"
          placeholder="Confirmar Contraseña"
          value={form.confirm}
          onChange={e => setForm({ ...form, confirm: e.target.value })}
        />
        {errors.confirm && <span className="error">{errors.confirm}</span>}

        <button type="submit">Registrarse</button>
      </form>
      <p className="auth-link">¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link></p>

      {/* NUEVO: Botón para volver al Home */}
      <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
        <Link to="/" style={{ color: '#777', fontSize: '0.9rem', textDecoration: 'none' }}>
          ← Volver al inicio
        </Link>
      </div>

    </div>
    
  );
}