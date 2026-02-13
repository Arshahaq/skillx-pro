import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  email: string;
  name: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => boolean;
  signup: (email: string, password: string) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

const DEMO_CREDENTIALS = { email: 'shahanhaq13', password: 'skillx123' };

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem('skillx_user');
    return stored ? JSON.parse(stored) : null;
  });

  useEffect(() => {
    if (user) localStorage.setItem('skillx_user', JSON.stringify(user));
    else localStorage.removeItem('skillx_user');
  }, [user]);

  const login = (email: string, password: string) => {
    if (email === DEMO_CREDENTIALS.email && password === DEMO_CREDENTIALS.password) {
      setUser({ email, name: 'Shahan Haq' });
      return true;
    }
    // Accept any signup credentials for prototype
    const users = JSON.parse(localStorage.getItem('skillx_users') || '[]');
    const found = users.find((u: any) => u.email === email && u.password === password);
    if (found) {
      setUser({ email, name: email.split('@')[0] });
      return true;
    }
    return false;
  };

  const signup = (email: string, password: string) => {
    const users = JSON.parse(localStorage.getItem('skillx_users') || '[]');
    if (users.find((u: any) => u.email === email)) return false;
    users.push({ email, password });
    localStorage.setItem('skillx_users', JSON.stringify(users));
    setUser({ email, name: email.split('@')[0] });
    return true;
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};
