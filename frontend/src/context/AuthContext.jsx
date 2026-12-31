
import {
  createContext,
  useContext,
  useEffect,
  useState
} from 'react';

import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore the logged-in user when the app opens
  useEffect(() => {
    const loadUser = async () => {
      const token = sessionStorage.getItem('civicfix_token');

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await api.get('/auth/profile');
        setUser(response.data.user);
      } catch (error) {
        sessionStorage.removeItem('civicfix_token');
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, []);

  // Register a new citizen
  const register = async (userData) => {
    const response = await api.post('/auth/register', userData);

    sessionStorage.setItem(
      'civicfix_token',
      response.data.token
    );

    setUser(response.data.user);

    return response.data;
  };

  // Login
  const login = async (email, password) => {
    const response = await api.post('/auth/login', {
      email,
      password
    });

    sessionStorage.setItem(
      'civicfix_token',
      response.data.token
    );

    setUser(response.data.user);

    return response.data;
  };

  // Logout
  const logout = () => {
    sessionStorage.removeItem('civicfix_token');
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        register,
        login,
        logout,
        isAuthenticated: Boolean(user),
        isAdmin: user?.role === 'admin'
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      'useAuth must be used inside AuthProvider'
    );
  }

  return context;
};
