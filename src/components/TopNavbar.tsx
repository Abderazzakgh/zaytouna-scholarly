import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { 
  Menu, 
  User, 
  Bell, 
  Settings, 
  LogOut,
  GraduationCap,
  Users,
  Shield,
  Home,
  BookOpen,
  MessageSquare,
  Award,
  FileText,
  Video,
  ChevronDown,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useAuth } from "@/hooks/useAuth";
import { signOut } from "@/lib/supabaseClient";

interface TopNavbarProps {
  user: any;
  role: 'student' | 'teacher' | 'admin';
}

const TopNavbar = ({ user, role }: TopNavbarProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  const handleLogout = async () => {
    await signOut();
    localStorage.removeItem('user_id');
    localStorage.removeItem('user_email');
    navigate('/');
  };

  // Role-specific styling and menu items
  const roleConfig = {
    student: {
      gradient: "from-emerald-600 to-green-700",
      bgColor: "bg-emerald-500",
      icon: GraduationCap,
      roleName: "طالب",
      menuItems: [
        { title: "لوحة التحكم", href: "/student-dashboard", icon: Home },
        { title: "المواد الدراسية", href: "/courses", icon: BookOpen },
        { title: "المكتبة الأكاديمية", href: "/academic-courses", icon: BookOpen },
        { title: "الدروس المباشرة", href: "/live/sample-class", icon: Video },
        { title: "النقاشات", href: "/discussions", icon: MessageSquare },
        { title: "الاختبارات", href: "/exam-system", icon: Award },
      ]
    },
    teacher: {
      gradient: "from-emerald-600 to-green-700",
      bgColor: "bg-emerald-500",
      icon: Users,
      roleName: "مدرس",
      menuItems: [
        { title: "لوحة التحكم", href: "/teacher-dashboard", icon: Home },
        { title: "المواد الدراسية", href: "/courses", icon: BookOpen },
        { title: "المكتبة الأكاديمية", href: "/academic-courses", icon: BookOpen },
        { title: "إدارة المحاضرات", href: "/lecture-management", icon: FileText },
        { title: "الدروس المباشرة", href: "/live/sample-class", icon: Video },
        { title: "النقاشات", href: "/discussions", icon: MessageSquare },
      ]
    },
    admin: {
      gradient: "from-emerald-600 to-green-700",
      bgColor: "bg-emerald-500",
      icon: Shield,
      roleName: "مشرف",
      menuItems: [
        { title: "لوحة التحكم", href: "/admin-dashboard", icon: Home },
        { title: "المواد الدراسية", href: "/courses", icon: BookOpen },
        { title: "المكتبة الأكاديمية", href: "/academic-courses", icon: BookOpen },
        { title: "إدارة المدرسين", href: "/user-management", icon: Users },
        { title: "إدارة المحاضرات", href: "/lecture-management", icon: FileText },
        { title: "المكتبة", href: "/library-management", icon: FileText },
      ]
    }
  };

  const config = roleConfig[role];
  const IconComponent = config.icon;

  const isActive = (href: string) => {
    return location.pathname === href;
  };

  return (
    <header className={`bg-gradient-to-r ${config.gradient} text-white shadow-xl sticky top-0 z-50`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Title */}
          <div className="flex items-center gap-4">
            <div className="bg-white/20 backdrop-blur-sm p-2 rounded-xl">
              <IconComponent className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold font-arabic-display">
                {role === 'student' && 'لوحة الطالب'}
                {role === 'teacher' && 'لوحة المدرس'}
                {role === 'admin' && 'لوحة المشرف'}
              </h1>
              <p className="text-sm text-white/80">
                {role === 'student' && 'متابعة التعلم الأكاديمي'}
                {role === 'teacher' && 'إدارة الدروس والمحتوى'}
                {role === 'admin' && 'إدارة النظام والمستخدمين'}
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {config.menuItems.map((item) => {
              const ItemIcon = item.icon;
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                    isActive(item.href)
                      ? 'bg-white/20 text-white shadow-inner'
                      : 'text-white/90 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <ItemIcon className="h-4 w-4" />
                  {item.title}
                </Link>
              );
            })}
          </nav>

          {/* Right Side Controls */}
          <div className="flex items-center gap-3">
            {/* Notifications */}
            <div className="relative hidden sm:block">
              <Button variant="ghost" size="sm" className="text-white hover:bg-white/10 relative">
                <Bell className="h-5 w-5" />
                <Badge className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  3
                </Badge>
              </Button>
            </div>

            {/* Settings */}
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/10 hidden sm:block">
              <Settings className="h-5 w-5" />
            </Button>

            {/* Profile Menu */}
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                className="flex items-center gap-2 text-white hover:bg-white/10"
                onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
              >
                <Avatar className="h-8 w-8 border-2 border-white/30">
                  <AvatarFallback className={`${config.bgColor} text-white font-bold text-sm`}>
                    {user?.email?.charAt(0).toUpperCase() || "U"}
                  </AvatarFallback>
                </Avatar>
                <span className="hidden md:inline text-sm font-medium">
                  {user?.email?.split('@')[0] || "مستخدم"}
                </span>
                <ChevronDown className="h-4 w-4" />
              </Button>

              {/* Profile Dropdown */}
              {isProfileMenuOpen && (
                <div className="absolute left-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 z-50">
                  <div className="p-4 border-b border-gray-100">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className={`${config.bgColor} text-white font-bold`}>
                          {user?.email?.charAt(0).toUpperCase() || "U"}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold text-gray-900">
                          {user?.email?.split('@')[0] || "مستخدم"}
                        </p>
                        <p className="text-sm text-gray-500">{config.roleName}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="py-2">
                    <button
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                      onClick={() => {
                        setIsProfileMenuOpen(false);
                        // Handle profile settings
                      }}
                    >
                      <User className="h-4 w-4" />
                      الملف الشخصي
                    </button>
                    <button
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                      onClick={() => {
                        setIsProfileMenuOpen(false);
                        // Handle account settings
                      }}
                    >
                      <Settings className="h-4 w-4" />
                      إعدادات الحساب
                    </button>
                  </div>
                  
                  <div className="border-t border-gray-100 py-2">
                    <button
                      className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                      onClick={handleLogout}
                    >
                      <LogOut className="h-4 w-4" />
                      تسجيل الخروج
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden text-white hover:bg-white/10"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden pb-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 mt-2">
              <nav className="space-y-1">
                {config.menuItems.map((item) => {
                  const ItemIcon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      to={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        isActive(item.href)
                          ? 'bg-white/20 text-white'
                          : 'text-white/90 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <ItemIcon className="h-4 w-4" />
                      {item.title}
                    </Link>
                  );
                })}
              </nav>
              
              <div className="mt-4 pt-4 border-t border-white/20 space-y-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full border-white/30 text-white hover:bg-white/10"
                  onClick={handleLogout}
                >
                  <LogOut className="h-4 w-4 ml-2" />
                  تسجيل الخروج
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default TopNavbar;