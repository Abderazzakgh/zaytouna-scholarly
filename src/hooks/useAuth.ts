import { useEffect, useState, useCallback } from 'react';
import supabaseClient, { onAuthStateChange, signOut as supabaseSignOut, getCurrentUser } from '@/lib/supabaseClient';

export interface AuthUser {
  id: string;
  email?: string;
  user_metadata?: Record<string, unknown>;
}

interface UseAuthReturn {
  user: AuthUser | null;
  loading: boolean;
  error: Error | null;
  signOut: () => Promise<void>;
  refreshUser: () => Promise<boolean>;
  waitForUserSync: (maxAttempts?: number) => Promise<boolean>;
  ensureUserState: (callback?: () => void) => Promise<boolean>;
}

/**
 * Hook مخصص لإدارة حالة المصادقة
 * يستمع لتغييرات تسجيل الدخول/الخروج
 */
export function useAuth(): UseAuthReturn {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  // الاستماع لتغييرات حالة المصادقة
  useEffect(() => {
    setLoading(true);

    // جلب المستخدم الحالي أولاً
    const checkUser = async () => {
      try {
        // حاول جلب المستخدم من Supabase
        const { data, error: err } = await getCurrentUser();
        if (err && err.message !== 'Auth session missing!') throw err;
        
        if (data?.user) {
          setUser({
            id: data.user.id,
            email: data.user.email,
            user_metadata: data.user.user_metadata
          });
        } else {
          // تحقق من localStorage كبديل
          const storedUserId = localStorage.getItem('user_id');
          const storedEmail = localStorage.getItem('user_email');
          const storedRole = localStorage.getItem('user_role');
          if (storedUserId) {
            setUser({
              id: storedUserId,
              email: storedEmail || undefined,
              user_metadata: storedRole ? { role: storedRole } : undefined
            });
          }
        }
      } catch (err) {
        const errorMsg = err instanceof Error ? err.message : 'Unknown error';
        // لا تعتبر 'Auth session missing' كخطأ حقيقي
        if (errorMsg !== 'Auth session missing!') {
          console.error('خطأ في فحص المستخدم:', err);
        }
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkUser();

    // الاستماع للتغييرات المستقبلية
    const { data } = supabaseClient.auth.onAuthStateChange((event, session) => {
      if (session?.user) {
        setUser({
          id: session.user.id,
          email: session.user.email,
          user_metadata: session.user.user_metadata
        });
        if (session.user.user_metadata?.role) {
          localStorage.setItem('user_role', session.user.user_metadata.role as string);
        }
      } else {
        setUser(null);
        localStorage.removeItem('user_id');
        localStorage.removeItem('user_email');
      }
      setError(null);
    });

    // تنظيف الاشتراك عند فك التثبيت
    return () => {
      data?.subscription?.unsubscribe();
    };
  }, []);

  // دالة تسجيل الخروج
  const handleSignOut = useCallback(async () => {
    try {
      setLoading(true);
      const { error: err } = await supabaseSignOut();
      if (err) throw err;
      setUser(null);
      localStorage.removeItem('user_id');
      localStorage.removeItem('user_email');
      localStorage.removeItem('user_role');
      localStorage.removeItem('user_session');
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error'));
    } finally {
      setLoading(false);
    }
  }, []);

  // Function to manually refresh user state with guaranteed sync
  const refreshUser = useCallback(async (): Promise<boolean> => {
    try {
      setLoading(true);
      const { data, error: err } = await getCurrentUser();
      
      if (err && err.message !== 'Auth session missing!') throw err;
      
      if (data?.user) {
        // Synchronous state update
        const userData = {
          id: data.user.id,
          email: data.user.email,
          user_metadata: data.user.user_metadata
        };
        
        setUser(userData);
        
        // Update localStorage synchronously
        localStorage.setItem('user_id', data.user.id);
        if (data.user.email) {
          localStorage.setItem('user_email', data.user.email);
        }
        if (data.user.user_metadata?.role) {
          localStorage.setItem('user_role', data.user.user_metadata.role as string);
        }
        
        // Verify state is updated
        return true;
      } else {
        // Check localStorage fallback
        const storedUserId = localStorage.getItem('user_id');
        const storedEmail = localStorage.getItem('user_email');
        
        if (storedUserId) {
          setUser({
            id: storedUserId,
            email: storedEmail || undefined,
            user_metadata: localStorage.getItem('user_role') ? { role: localStorage.getItem('user_role') } : undefined
          });
          return true;
        } else {
          setUser(null);
          return false;
        }
      }
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Unknown error';
      if (errorMsg !== 'Auth session missing!') {
        console.error('Error refreshing user:', err);
        setError(err instanceof Error ? err : new Error('Unknown error'));
      }
      setUser(null);
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  // Advanced sync function with polling
  const waitForUserSync = useCallback(async (maxAttempts = 10): Promise<boolean> => {
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      const isSynced = await refreshUser();
      if (isSynced) return true;
      
      // Exponential backoff
      await new Promise(resolve => setTimeout(resolve, Math.pow(1.5, attempt) * 50));
    }
    return false;
  }, [refreshUser]);

  // Enhanced state synchronization with callback
  const ensureUserState = useCallback(async (callback?: () => void): Promise<boolean> => {
    // First, try to get user from Supabase
    const { data, error } = await getCurrentUser();
    
    if (data?.user) {
      // Direct sync from Supabase session
      setUser({
        id: data.user.id,
        email: data.user.email,
        user_metadata: data.user.user_metadata
      });
      
      localStorage.setItem('user_id', data.user.id);
      if (data.user.email) {
        localStorage.setItem('user_email', data.user.email);
      }
      if (data.user.user_metadata?.role) {
        localStorage.setItem('user_role', data.user.user_metadata.role as string);
      }
      
      if (callback) callback()
      return true;
    } else {
      // Fallback to localStorage
      const storedUserId = localStorage.getItem('user_id');
      if (storedUserId) {
        const storedEmail = localStorage.getItem('user_email');
        const storedRole = localStorage.getItem('user_role');
        setUser({
          id: storedUserId,
          email: storedEmail || undefined,
          user_metadata: storedRole ? { role: storedRole } : undefined
        });
        if (callback) callback();
        return true;
      }
    }
    
    return false;
  }, []);

  return {
    user,
    loading,
    error,
    signOut: handleSignOut,
    refreshUser,
    waitForUserSync,
    ensureUserState,
  };
}

export default useAuth;
