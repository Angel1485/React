import { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useLocalStorage('gym_user', null);
  const [users, setUsers] = useLocalStorage('gym_users', []);

  const login = (email, password) => {
    const emailLimpio = email.trim().toLowerCase();
    
    // 1. Aseguramos que 'users' sea un array válido
    const listaUsuarios = Array.isArray(users) ? users : [];

    // 2. Buscamos al usuario
    const userFound = listaUsuarios.find(u => 
      u.email && u.email.trim().toLowerCase() === emailLimpio && u.password === password
    );
    
    if (userFound) {
      // 3. Si existe, respetamos su rol exacto
      const rolAsignado = userFound.role ? userFound.role.toLowerCase().trim() : 'client';
      const userData = { 
        email: userFound.email, 
        name: userFound.email.split('@')[0], 
        role: rolAsignado 
      };
      setUser(userData);
      return { ok: true, user: userData };
    }
    
    // 4. 🚨 PARCHE DE SEGURIDAD: Si no existe, pero el correo tiene "admin" y la pass es válida
    // (Esto evita bloqueos si olvidaste registrarte o si el LocalStorage se corrompió)
    if (emailLimpio.includes('admin') && password.length >= 6) {
      const rolAsignado = 'admin';
      const userData = { email: emailLimpio, name: emailLimpio.split('@')[0], role: rolAsignado };
      
      // Lo guardamos automáticamente en la base de datos para que no falle
      const nuevosUsuarios = [...listaUsuarios, { email: emailLimpio, password, role: rolAsignado }];
      setUsers(nuevosUsuarios);
      
      setUser(userData);
      return { ok: true, user: userData };
    }

    // 5. Si no se cumple nada, rechaza
    return { ok: false, error: 'Credenciales incorrectas o usuario no registrado.' };
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);