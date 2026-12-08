import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { useLocalStorage } from '../../hooks/useLocalStorage';

export default function Perfil() {
  const { user } = useAuth();
  const { showToast } = useToast();
  
  const [profile, setProfile] = useLocalStorage(`profile_${user?.email}`, {
    nombre: user?.name || '',
    telefono: '+1 234 567 8900',
    direccion: 'Calle Falsa 123',
    foto: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'
  });

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(profile);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = (e) => {
    e.preventDefault();
    setProfile(formData);
    setIsEditing(false);
    showToast('Perfil actualizado correctamente', 'success');
  };

  return (
    <div>
      <h2 className="section-title">Mi Perfil</h2>
      
      <div className="perfil-container">
        <div className="perfil-header">
          <img src={profile.foto} alt="Foto de perfil" className="perfil-avatar" />
          <div className="perfil-info">
            <h3>{profile.nombre}</h3>
            <p>{user?.email}</p>
            <span className={`badge ${user?.role === 'admin' ? 'badge-admin' : 'badge-paid'}`}>
              {user?.role === 'admin' ? 'Administrador' : 'Cliente'}
            </span>
          </div>
          {!isEditing && (
            <button className="btn-primary" style={{ width: 'auto' }} onClick={() => setIsEditing(true)}>
              ✏️ Editar Perfil
            </button>
          )}
        </div>

        {isEditing ? (
          /* FORMULARIO DE EDICIÓN */
          <form className="form-card" onSubmit={handleSave} style={{ maxWidth: '100%', borderRadius: '0', border: 'none', background: 'transparent' }}>
            <h4>Editar Datos Personales</h4>
            
            <label>Nombre Completo:</label>
            <input type="text" name="nombre" value={formData.nombre} onChange={handleChange} required />
            
            <label>Teléfono:</label>
            <input type="tel" name="telefono" value={formData.telefono} onChange={handleChange} />
            
            <label>Dirección:</label>
            <input type="text" name="direccion" value={formData.direccion} onChange={handleChange} />
            
            <label>URL de Foto de Perfil:</label>
            <input type="url" name="foto" value={formData.foto} onChange={handleChange} placeholder="https://..." />

            <div className="form-actions">
              <button type="submit" className="btn-primary">Guardar Cambios</button>
              <button type="button" className="btn-primary btn-cancel" onClick={() => setIsEditing(false)}>Cancelar</button>
            </div>
          </form>
        ) : (
          /* VISTA DE SOLO LECTURA */
          <div className="perfil-detalles">
            <div className="detalle-item">
              <span className="detalle-label">Teléfono:</span>
              <span className="detalle-value">{profile.telefono}</span>
            </div>
            <div className="detalle-item">
              <span className="detalle-label">Dirección:</span>
              <span className="detalle-value">{profile.direccion}</span>
            </div>
            <div className="detalle-item">
              <span className="detalle-label">Correo:</span>
              <span className="detalle-value">{user?.email}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}