import { createContext, createElement, useContext, useMemo, useState } from 'react';
import api from '../api/axios';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  const login = ({ token: jwtToken, user: userData }) => {
    localStorage.setItem('token', jwtToken);
    localStorage.setItem('user', JSON.stringify(userData));
    setToken(jwtToken);
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken('');
    setUser(null);
  };

  const register = async (payload) => {
    const response = await api.post('/auth/register', payload);

    if (response.data?.token && response.data?.user) {
      login(response.data);
    }

    return response.data;
  };

  const loginRequest = async (payload) => {
    const response = await api.post('/auth/login', payload);

    if (response.data?.token && response.data?.user) {
      login(response.data);
    }

    return response.data;
  };

  const value = useMemo(
    () => ({
      token,
      user,
      isAuthenticated: Boolean(token),
      register,
      loginRequest,
      logout
    }),
    [token, user]
  );

  return createElement(AuthContext.Provider, { value }, children);
};

export const useAuth = () => useContext(AuthContext);
