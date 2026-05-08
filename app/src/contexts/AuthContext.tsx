import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import * as api from '../services/api';

interface User {
  id: number;
  nickname: string;
  isNew: boolean;
  hasGoal: boolean;
}

interface AuthState {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, nickname: string) => Promise<void>;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthState>(null!);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.initToken().then(() => {
      api.user.getProfile().then(p => {
        setUser({ id: p.id, nickname: p.nickname, isNew: false, hasGoal: p.has_goal });
      }).catch(() => {}).finally(() => setLoading(false));
    });
  }, []);

  const login = async (email: string, password: string) => {
    const res = await api.auth.login({ email, password });
    setUser(res.user);
  };

  const register = async (email: string, password: string, nickname: string) => {
    const res = await api.auth.register({ email, password, nickname });
    setUser(res.user);
  };

  const logout = () => { setUser(null); };

  const refreshUser = async () => {
    try {
      const p = await api.user.getProfile();
      setUser({ id: p.id, nickname: p.nickname, isNew: false, hasGoal: p.has_goal });
    } catch {}
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
