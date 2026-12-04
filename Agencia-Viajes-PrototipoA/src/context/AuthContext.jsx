import { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useLocalStorage('agency_user', null);

  const login = (email, password) => {
    // Simulación: cualquier email con contraseña >= 6 caracteres funciona
    if (email && password.length >= 6) {
      const userData = { email, name: email.split('@')[0] };
      setUser(userData);
      return { ok: true };
    }
    return { ok: false, error: 'Credenciales inválidas (mínimo 6 caracteres)' };
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);