import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { User, AuthContextType } from '../types';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  // Load user from local storage on mount
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('sb_user');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
    } catch (e) {
      console.error("Failed to load user", e);
    }
  }, []);

  const login = async (username: string) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    const newUser = { id: Date.now().toString(), username };
    setUser(newUser);
    localStorage.setItem('sb_user', JSON.stringify(newUser));
  };

  const signup = async (username: string) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    const newUser = { id: Date.now().toString(), username };
    setUser(newUser);
    localStorage.setItem('sb_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('sb_user');
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isAuthenticated: !!user, 
      login, 
      signup, 
      logout 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within a AuthProvider');
  }
  return context;
};