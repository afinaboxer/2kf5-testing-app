import { createContext, useState, useContext, type ReactNode } from 'react';

type Role = 'student' | 'admin' | null;

type AuthContextType = {
  role: Role;
  login: (newRole: Role, remember?: boolean) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

const STORAGE_KEY = 'role';

const getSavedRole = (): Role => {
  const saved = localStorage.getItem(STORAGE_KEY);
  return (saved as Role) || null;
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role>(getSavedRole());

  const login = (newRole: Role, remember: boolean = true) => {
    setRole(newRole);
    if (remember) {
      localStorage.setItem(STORAGE_KEY, newRole || '');
    }
  };

  const logout = () => {
    setRole(null);
    localStorage.removeItem(STORAGE_KEY);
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