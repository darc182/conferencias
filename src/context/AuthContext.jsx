import { createContext, useState, useEffect } from 'react';
import { apiService } from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Cargar el usuario del localStorage al iniciar la aplicación
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  // Función de inicio de sesión con API real
  const login = async (credentials) => {
    try {
      const response = await apiService.auth.login(credentials);
      
      if (response.token && response.user) {
        setUser(response.user);
        return { success: true, user: response.user };
      } else {
        return { success: false, message: 'Credenciales incorrectas' };
      }
    } catch (error) {
      console.error('Error en login:', error);
      
      // Manejar diferentes tipos de errores
      if (error.response?.status === 401) {
        return { success: false, message: 'Usuario o contraseña incorrectos' };
      } else if (error.response?.status === 404) {
        return { success: false, message: 'Usuario no encontrado' };
      } else {
        return { success: false, message: 'Error de conexión. Verifica que el servidor esté ejecutándose.' };
      }
    }
  };

  // Función de cierre de sesión
  const logout = () => {
    apiService.auth.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
