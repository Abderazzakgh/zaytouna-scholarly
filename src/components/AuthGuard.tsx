import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Loader } from "lucide-react";
import { supabase } from "@/lib/supabaseClient";

interface AuthGuardProps {
  children: React.ReactNode;
}

const AuthGuard = ({ children }: AuthGuardProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, loading: authLoading, ensureUserState } = useAuth();
  const [isChecking, setIsChecking] = useState(true);

  // Helper function to get user role from the database if not in metadata
  const getUserRole = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('role')
        .eq('id', userId)
        .single();

      if (error) {
        console.error('Error fetching user role:', error);
        return 'student'; // default role
      }
      
      return data.role || 'student';
    } catch (error) {
      console.error('Error getting user role:', error);
      return 'student'; // default role
    }
  };

  useEffect(() => {
    const checkAuthStatus = async () => {
      setIsChecking(true);
      
      // First check current state
      if (user) {
        // Check if accessing a role-specific dashboard
        const isRoleSpecificDashboard = [
          '/student-dashboard', 
          '/teacher-dashboard', 
          '/admin-dashboard'
        ].includes(location.pathname);
        
        if (!isRoleSpecificDashboard && location.pathname === '/dashboard') {
          // Redirect to role-specific dashboard if on general dashboard
          let userRole = user.user_metadata?.role;
          
          // If role not in metadata, fetch from database
          if (!userRole) {
            userRole = await getUserRole(user.id);
          }
          
          switch (userRole) {
            case 'admin':
              navigate('/admin-dashboard', { replace: true });
              break;
            case 'teacher':
              navigate('/teacher-dashboard', { replace: true });
              break;
            case 'student':
            default:
              navigate('/student-dashboard', { replace: true });
              break;
          }
        }
        
        // If accessing a role-specific dashboard, ensure user has proper role
        if (isRoleSpecificDashboard) {
          let userRole = user.user_metadata?.role;
          
          // If role not in metadata, fetch from database
          if (!userRole) {
            userRole = await getUserRole(user.id);
          }
          
          // Check if user is accessing their own role dashboard
          const requestedRole = location.pathname.replace('/', '').replace('-dashboard', '');
          
          // Allow access if user has the matching role
          if (requestedRole === 'student' || requestedRole === 'teacher' || requestedRole === 'admin') {
            if (userRole !== requestedRole) {
              // Redirect to user's actual role dashboard
              navigate(`/${userRole}-dashboard`, { replace: true });
            }
          }
        }
        
        setIsChecking(false);
        return;
      }

      // If no user but we have localStorage data, try to sync
      const storedUserId = localStorage.getItem('user_id');
      const storedAuthenticated = localStorage.getItem('user_authenticated');
      
      if (storedUserId && storedAuthenticated) {
        const synced = await ensureUserState();
        if (synced) {
          // Check if user is now available after sync
          if (user) {
            // Redirect to role-specific dashboard after sync
            let userRole = user.user_metadata?.role;
            
            // If role not in metadata, fetch from database
            if (!userRole) {
              userRole = await getUserRole(user.id);
            }
            
            switch (userRole) {
              case 'admin':
                navigate('/admin-dashboard', { replace: true });
                break;
              case 'teacher':
                navigate('/teacher-dashboard', { replace: true });
                break;
              case 'student':
              default:
                navigate('/student-dashboard', { replace: true });
                break;
            }
          }
        } else {
          // If sync fails, clear localStorage and redirect
          localStorage.removeItem('user_id');
          localStorage.removeItem('user_email');
          localStorage.removeItem('user_authenticated');
          if (location.pathname !== '/login') {
            navigate('/login');
          }
        }
      } else if (location.pathname !== '/login') {
        // No localStorage data, redirect to login
        navigate('/login');
      }
      
      setIsChecking(false);
    };

    checkAuthStatus();
  }, [user, navigate, location.pathname, ensureUserState]);

  // Show loading state during checks
  if (isChecking || authLoading) {
    return (
      <div className="min-h-screen bg-gradient-warm flex items-center justify-center" dir="rtl">
        <div className="text-center">
          <Loader className="h-8 w-8 animate-spin mx-auto mb-4 text-primary" />
          <p className="text-muted-foreground">جاري التحقق من حالة المصادقة...</p>
        </div>
      </div>
    );
  }

  // If we have a user, render children
  if (user) {
    return <>{children}</>;
  }

  // If no user and not checking, this should redirect via useEffect
  return null;
};

export default AuthGuard;