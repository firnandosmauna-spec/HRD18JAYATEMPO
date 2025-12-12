import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type UserRole = 'admin' | 'manager' | 'staff';
export type ModuleType = 'hrd' | 'accounting' | 'inventory' | 'customer' | 'project';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  modules: ModuleType[];
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string, rememberMe: boolean) => Promise<boolean>;
  logout: () => void;
  hasModuleAccess: (module: ModuleType) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for demonstration
const mockUsers: Record<string, { password: string; user: User }> = {
  'admin@company.com': {
    password: 'admin123',
    user: {
      id: '1',
      email: 'admin@company.com',
      name: 'Administrator',
      role: 'admin',
      modules: ['hrd', 'accounting', 'inventory', 'customer', 'project'],
    },
  },
  'manager@company.com': {
    password: 'manager123',
    user: {
      id: '2',
      email: 'manager@company.com',
      name: 'Manager User',
      role: 'manager',
      modules: ['hrd', 'accounting', 'inventory', 'project'],
    },
  },
  'staff@company.com': {
    password: 'staff123',
    user: {
      id: '3',
      email: 'staff@company.com',
      name: 'Staff User',
      role: 'staff',
      modules: ['hrd', 'customer'],
    },
  },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string, rememberMe: boolean): Promise<boolean> => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const userData = mockUsers[email.toLowerCase()];
    if (userData && userData.password === password) {
      setUser(userData.user);
      if (rememberMe) {
        localStorage.setItem('user', JSON.stringify(userData.user));
      } else {
        sessionStorage.setItem('user', JSON.stringify(userData.user));
      }
      setIsLoading(false);
      return true;
    }
    
    setIsLoading(false);
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    sessionStorage.removeItem('user');
  };

  const hasModuleAccess = (module: ModuleType): boolean => {
    return user?.modules.includes(module) ?? false;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        logout,
        hasModuleAccess,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
