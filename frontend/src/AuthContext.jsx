import React, { createContext, useContext, useState, useEffect } from 'react';
import api from './api';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

const login = async (username, password) => {
    try {
      // 1. Package the data using URLSearchParams
      const formData = new URLSearchParams();
      formData.append('username', username);
      formData.append('password', password);

      // 2. Send the POST request to the default login endpoint /login
      await api.post('/login', formData.toString(), {
        headers: {
          // 3. Crucially, set the Content-Type header
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      });

      // After successful login, Spring sets the JSESSIONID cookie.
      setUser({ id: 1, username: username, role: 'USER' });
      return true;
    } catch (error) {
      console.error('Login failed:', error);
      // Spring Security returns a 401 Unauthorized status on failure
      throw new Error('Invalid credentials'); 
    }
  };

  const logout = async () => {
    try {
      // Spring Security's configured logout URL is /logout
      await api.post('/logout'); 
      setUser(null);
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  useEffect(() => {
      setLoading(false);
  }, []);

  const value = {
    user,
    loading,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{!loading && children}</AuthContext.Provider>;
};