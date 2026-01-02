import React, { createContext, useContext, useState, useEffect } from 'react';
import { API } from '../api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // On mount, check if a user session exists in local storage or SQLite
  useEffect(() => {
    const savedUser = localStorage.getItem('app_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (credentials) => {
    // In Electron, we verify against our local SQLite Users table
    const response = await API.auth.login(credentials);
    if (response.success) {
      setUser(response.user);
      localStorage.setItem('app_user', JSON.stringify(response.user));
      return { success: true };
    }
    return { success: false, message: response.message };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('app_user');
  };

  // Helper to check permissions
  const hasPermission = (requiredRole) => {
    if (!user) return false;
    if (user.role === 'admin') return true; // Admin has access to everything
    return user.role === requiredRole;
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading, hasPermission }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);