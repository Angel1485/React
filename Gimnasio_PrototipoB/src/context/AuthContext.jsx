import { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useLocalStorage('gym_user', null);
  const [users] = useLocalStorage('gym_users', []);

  const login = (email, password) => {
    const userFound = users.find(u => u.email === email && u.password === password);
    
    if (userFound) {
      const userData = { email: userFound.email, name: userFound.email.split('@')[0], role: userFound.role };
      setUser(userData);
      return { ok: true, user: userData };
    }
    
    // Fallback para pruebas rápidas
    if (email && password.length >= 6) {
      const role = email.includes('admin') ? 'admin' : 'client';
      const userData = { email, name: email.split('@')[0], role };
      setUser(userData);
      return { ok: true, user: userData };
    }

    return { ok: false, error: 'Credenciales inválidas' };
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);