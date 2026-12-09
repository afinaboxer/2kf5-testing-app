import { createContext, useState, useContext } from 'react';
import type { ReactNode } from 'react';

type Role = 'student' | 'admin' | null;

type AuthContextType = {
  role: Role;
  login: (newRole: Role, remember?: boolean) => void;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextType | null>(null);

const STORAGE_KEY = 'role';

const getSavedRole = (): Role => {
  const savedLocal = localStorage.getItem(STORAGE_KEY);
  if (savedLocal === 'admin' || savedLocal === 'student') return savedLocal;

  const savedSession = sessionStorage.getItem(STORAGE_KEY);
  if (savedSession === 'admin' || savedSession === 'student') return savedSession;

  return null;
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role>(getSavedRole());

  const login = (newRole: Role, remember: boolean = true) => {
    localStorage.removeItem(STORAGE_KEY);
    sessionStorage.removeItem(STORAGE_KEY);

    if (remember) {
      localStorage.setItem(STORAGE_KEY, newRole || '');
    } else {
      sessionStorage.setItem(STORAGE_KEY, newRole || '');
    }
    
    setRole(newRole);
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    sessionStorage.removeItem(STORAGE_KEY);
    setRole(null);
  };

  return (
    <AuthContext.Provider value={{ role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth должен использоваться внутри AuthProvider');
  }
  return context;
}