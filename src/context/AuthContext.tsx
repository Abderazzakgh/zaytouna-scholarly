import React, { createContext, useContext, ReactNode } from 'react';
import { useAuth } from '@/hooks/useAuth';

interface AuthUser {
  id: string;
  email?: string;
  user_metadata?: Record<string, unknown>;
}

interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  error: Error | null;
  signOut: () => Promise<void>;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

/**
 * مزود السياق للمصادقة
 * يجب أن يحيط برمز التطبيق الرئيسي
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const { user, loading, error, signOut } = useAuth();

  const value: AuthContextType = {
    user,
    loading,
    error,
    signOut,
    isAuthenticated: !!user,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

/**
 * Hook لاستخدام سياق المصادقة
 * استخدمه في أي مكون للوصول إلى بيانات المستخدم الحالي
 */
export function useAuthContext(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuthContext يجب أن يُستخدم داخل <AuthProvider>');
  }
  return context;
}

export default AuthContext;
