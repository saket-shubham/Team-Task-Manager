import { createContext, useContext, useEffect, useState } from 'react';
import axios from '../api/axios.js';

const AuthContext = createContext(null);

const tokenKey = 'ttm_auth_token';
const userKey = 'ttm_auth_user';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const storedUser = window.localStorage.getItem(userKey);
    return storedUser ? JSON.parse(storedUser) : null;
  });
  const [token, setToken] = useState(() => window.localStorage.getItem(tokenKey) || '');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (token) {
      axios.defaults.headers.common.Authorization = `Bearer ${token}`;
    } else {
      delete axios.defaults.headers.common.Authorization;
    }
  }, [token]);

  const saveSession = (userData, tokenValue) => {
    setUser(userData);
    setToken(tokenValue);
    window.localStorage.setItem(userKey, JSON.stringify(userData));
    window.localStorage.setItem(tokenKey, tokenValue);
  };

  const clearSession = () => {
    setUser(null);
    setToken('');
    window.localStorage.removeItem(userKey);
    window.localStorage.removeItem(tokenKey);
    delete axios.defaults.headers.common.Authorization;
  };

  const login = async (credentials) => {
    try {
      setLoading(true);
      setErrorMessage('');
      const response = await axios.post('/auth/login', credentials);
      saveSession(response.data.user, response.data.token);
      return response.data.user;
    } catch (error) {
      setErrorMessage(error?.response?.data?.message || 'Failed to login');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const signup = async (payload) => {
    try {
      setLoading(true);
      setErrorMessage('');
      const response = await axios.post('/auth/signup', payload);
      saveSession(response.data.user, response.data.token);
      return response.data.user;
    } catch (error) {
      setErrorMessage(error?.response?.data?.message || 'Failed to signup');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, errorMessage, login, signup, clearSession, setErrorMessage }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
