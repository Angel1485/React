import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { useToast } from '../../context/ToastContext';

export default function Register() {
  const [form, setForm] = useState({ email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [users, setUsers] = useLocalStorage('agency_users', []);
  const { showToast } = useToast();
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
      showToast('Cuenta creada exitosamente. Ahora puedes iniciar sesión.', 'success');
      navigate('/login');
    } else {
      showToast('Por favor corrige los errores en el formulario', 'error');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Crear Cuenta</h2>
        <p className="auth-subtitle">Únete para empezar a viajar</p>
        
        <form onSubmit={handleSubmit}>
          <input type="email" placeholder="Correo electrónico" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          {errors.email && <span className="error-msg">{errors.email}</span>}

          <input type="password" placeholder="Contraseña" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
          {errors.password && <span className="error-msg">{errors.password}</span>}

          <input type="password" placeholder="Confirmar Contraseña" value={form.confirm} onChange={e => setForm({ ...form, confirm: e.target.value })} />
          {errors.confirm && <span className="error-msg">{errors.confirm}</span>}

          <button type="submit" className="btn-primary btn-block">Registrarse</button>
        </form>
        
        <p className="auth-link">
          ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
        </p>
      </div>
    </div>
  );
}