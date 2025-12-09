"use client";

import React, { createContext, useContext, useState, useMemo } from 'react';
import type { User, Role } from '@/lib/types';
import { users } from '@/lib/data';

interface AuthContextType {
  user: User;
  setUser: (user: User) => void;
  login: (role: Role) => void;
  logout: () => void;
}

const GUEST_USER: User = { id: 0, nickname: 'Guest', email: '', role: 'guest', avatarUrl: 'https://i.pravatar.cc/150?u=guest' };

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User>(GUEST_USER);

  const login = (role: Role) => {
    const userToLogin = users.find(u => u.role === role) || GUEST_USER;
    setUser(userToLogin);
  };

  const logout = () => {
    setUser(GUEST_USER);
  };

  const contextValue = useMemo(() => ({ user, setUser, login, logout }), [user]);

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
