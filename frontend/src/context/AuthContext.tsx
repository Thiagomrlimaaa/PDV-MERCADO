'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Tenant } from '@/types';

interface AuthContextType {
  token: string | null;
  user: User | null;
  tenant: Tenant | null;
  login: (token: string, user: User, tenant?: Tenant) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType>({
  token: null,
  user: null,
  tenant: null,
  login: () => {},
  logout: () => {},
  isAuthenticated: false,
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [tenant, setTenant] = useState<Tenant | null>(null);

  useEffect(() => {
    const savedToken = localStorage.getItem('pdv_token');
    const savedUser = localStorage.getItem('pdv_user');
    const savedTenant = localStorage.getItem('pdv_tenant');

    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
      if (savedTenant) setTenant(JSON.parse(savedTenant));
    }
  }, []);

  const login = (newToken: string, newUser: User, newTenant?: Tenant) => {
    setToken(newToken);
    setUser(newUser);
    if (newTenant) setTenant(newTenant);

    localStorage.setItem('pdv_token', newToken);
    localStorage.setItem('pdv_user', JSON.stringify(newUser));
    if (newTenant) localStorage.setItem('pdv_tenant', JSON.stringify(newTenant));
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    setTenant(null);
    localStorage.removeItem('pdv_token');
    localStorage.removeItem('pdv_user');
    localStorage.removeItem('pdv_tenant');
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        tenant,
        login,
        logout,
        isAuthenticated: !!token,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
