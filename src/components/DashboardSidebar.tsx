import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { 
  LayoutDashboard,
  BookOpen,
  Users,
  Video,
  MessageSquare,
  ClipboardList,
  FileText,
  Award,
  Settings,
  User,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Book,
  GraduationCap,
  Shield,
  BarChart3,
  Calendar,
  Library,
  Presentation,
  School
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useAuth } from "@/hooks/useAuth";

const DashboardSidebar = () => {
  const location = useLocation();
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuSections = [
    {
      title: "الرئيسية",
      items: [
        {
          title: "لوحة التحكم",
          icon: LayoutDashboard,
          href: "/dashboard",
          roles: ["student", "teacher", "admin"]
        }
      ]
    },
    {
      title: "التعلم",
      items: [
        {
          title: "المواد الدراسية",
          icon: BookOpen,
          href: "/courses",
          roles: ["student", "teacher", "admin"]
        },
        {
          title: "المكتبة الأكاديمية",
          icon: GraduationCap,
          href: "/academic-courses",
          roles: ["student", "teacher", "admin"]
        },
        {
          title: "مكتبة الدروس",
          icon: Library,
          href: "/courses-library",
          roles: ["student", "teacher", "admin"]
        },
        {
          title: "الدروس المباشرة",
          icon: Video,
          href: "/live/sample-class",
          roles: ["student", "teacher", "admin"]
        }
      ]
    },
    {
      title: "التواصل",
      items: [
        {
          title: "النقاشات",
          icon: MessageSquare,
          href: "/discussions",
          roles: ["student", "teacher", "admin"]
        }
      ]
    },
    {
      title: "التقييم",
      items: [
        {
          title: "الاختبارات",
          icon: ClipboardList,
          href: "/exam-system",
          roles: ["student", "teacher", "admin"]
        },
        {
          title: "الشهادات",
          icon: Award,
          href: "/certification-system",
          roles: ["student", "teacher", "admin"]
        }
      ]
    },
    {
      title: "الإدارة",
      items: [
        {
          title: "إدارة المدرسين",
          icon: Users,
          href: "/user-management",
          roles: ["admin"]
        },
        {
          title: "إدارة المحاضرات",
          icon: Presentation,
          href: "/lecture-management",
          roles: ["teacher", "admin"]
        },
        {
          title: "المكتبة",
          icon: FileText,
          href: "/library-management",
          roles: ["teacher", "admin"]
        }
      ]
    }
  ];

  const userRole = user?.user_metadata?.role || "student";
  const userRoleString = typeof userRole === 'string' ? userRole : 'student';
  
  // Flatten and filter menu items based on user role
  const filteredMenuItems = menuSections.flatMap(section => 
    section.items.filter(item => item.roles.includes(userRoleString))
  );

  const isActive = (href: string) => {
    return location.pathname === href;
  };

  const SidebarContent = () => (
    <div className={`flex flex-col h-full ${isCollapsed ? 'w-16' : 'w-64'} transition-all duration-300 bg-gradient-to-b from-card to-gray-50 border-l border-border shadow-xl`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border bg-white/50 backdrop-blur-sm">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="mr-2 hover:bg-primary/10 transition-colors"
        >
          {isCollapsed ? <ChevronLeft className="h-4 w-4 text-primary" /> : <ChevronRight className="h-4 w-4 text-primary" />}
        </Button>
        {!isCollapsed && (
          <div className="text-right flex-1">
            <h2 className="text-lg font-bold text-primary font-arabic-display">القائمة</h2>
            <p className="text-xs text-muted-foreground truncate">مرحباً، {user?.email?.split('@')[0]}</p>
          </div>
        )}
      </div>

      {/* Menu Sections */}
      <nav className="flex-1 overflow-y-auto py-4">
        <div className="space-y-1 px-2">
          {menuSections.map((section, sectionIndex) => {
            // Filter items for current user role
            const sectionItems = section.items.filter(item => item.roles.includes(userRoleString));
            
            // Skip empty sections
            if (sectionItems.length === 0) return null;
            
            return (
              <div key={sectionIndex} className="mb-2">
                {!isCollapsed && (
                  <div className="px-3 py-2">
                    <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      {section.title}
                    </h3>
                  </div>
                )}
                <ul className="space-y-1">
                  {sectionItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <li key={item.href}>
                        <Link to={item.href}>
                          <div className={`
                            flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200
                            ${isActive(item.href) 
                              ? 'bg-primary text-primary-foreground shadow-sm border border-primary/20' 
                              : 'text-foreground hover:bg-accent hover:text-accent-foreground hover:shadow-sm'
                            }
                            ${isCollapsed ? 'justify-center' : 'flex-row-reverse'}
                          `}>
                            <Icon className="h-5 w-5" />
                            {!isCollapsed && <span className="truncate">{item.title}</span>}
                          </div>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-border bg-white/30 backdrop-blur-sm">
        <div className={`flex items-center gap-3 ${isCollapsed ? 'justify-center' : 'flex-row-reverse'}`}>
          <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
            userRoleString === 'student' ? 'bg-blue-500' :
            userRoleString === 'teacher' ? 'bg-green-500' :
            'bg-purple-500'
          }`}>
            {userRoleString === 'student' && <GraduationCap className="h-5 w-5 text-white" />}
            {userRoleString === 'teacher' && <School className="h-5 w-5 text-white" />}
            {userRoleString === 'admin' && <Shield className="h-5 w-5 text-white" />}
          </div>
          {!isCollapsed && (
            <div className="flex-1 min-w-0 text-right">
              <p className="text-sm font-semibold truncate text-foreground">{user?.email?.split('@')[0]}</p>
              <p className="text-xs text-muted-foreground capitalize">
                {userRoleString === 'student' && 'طالب'}
                {userRoleString === 'teacher' && 'مدرس'}
                {userRoleString === 'admin' && 'مشرف'}
              </p>
            </div>
          )}
        </div>
        
        {!isCollapsed && (
          <div className="mt-3 pt-3 border-t border-border/50">
            <Button 
              variant="outline" 
              size="sm" 
              className="w-full text-xs border-border/50 hover:bg-primary/5"
              onClick={() => {
                // Handle logout or settings
              }}
            >
              <Settings className="h-3 w-3 ml-1" />
              الإعدادات
            </Button>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:block fixed right-0 top-0 h-full z-40">
        <SidebarContent />
      </div>

      {/* Mobile Sidebar */}
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild>
          <Button 
            variant="outline" 
            size="sm" 
            className="lg:hidden fixed top-4 right-4 z-50 bg-white/80 backdrop-blur-sm border-border/30 hover:bg-white"
          >
            <Menu className="h-4 w-4" />
          </Button>
        </SheetTrigger>
        <SheetContent side="right" className="p-0 w-64 bg-gradient-to-b from-card to-gray-50">
          <div className="flex items-center justify-between p-4 border-b border-border bg-white/50">
            <h2 className="text-lg font-bold text-primary font-arabic-display">القائمة</h2>
            <Button variant="ghost" size="sm" onClick={() => setIsOpen(false)} className="hover:bg-primary/10">
              <X className="h-4 w-4 text-primary" />
            </Button>
          </div>
          
          <nav className="py-4 flex-1 overflow-y-auto">
            <div className="space-y-1 px-2">
              {menuSections.map((section, sectionIndex) => {
                const sectionItems = section.items.filter(item => item.roles.includes(userRoleString));
                if (sectionItems.length === 0) return null;
                
                return (
                  <div key={sectionIndex} className="mb-2">
                    <div className="px-3 py-2">
                      <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        {section.title}
                      </h3>
                    </div>
                    <ul className="space-y-1">
                      {sectionItems.map((item) => {
                        const Icon = item.icon;
                        return (
                          <li key={item.href}>
                            <Link to={item.href} onClick={() => setIsOpen(false)}>
                              <div className={`
                                flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200
                                ${isActive(item.href) 
                                  ? 'bg-primary text-primary-foreground shadow-sm border border-primary/20' 
                                  : 'text-foreground hover:bg-accent hover:text-accent-foreground hover:shadow-sm'
                                }
                              `}>
                                <Icon className="h-5 w-5" />
                                <span className="truncate">{item.title}</span>
                              </div>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>
          </nav>
          
          <div className="p-4 border-t border-border bg-white/30">
            <div className="flex items-center gap-3 mb-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                userRoleString === 'student' ? 'bg-blue-500' :
                userRoleString === 'teacher' ? 'bg-green-500' :
                'bg-purple-500'
              }`}>
                {userRoleString === 'student' && <GraduationCap className="h-5 w-5 text-white" />}
                {userRoleString === 'teacher' && <School className="h-5 w-5 text-white" />}
                {userRoleString === 'admin' && <Shield className="h-5 w-5 text-white" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate">{user?.email?.split('@')[0]}</p>
                <p className="text-xs text-muted-foreground capitalize">
                  {userRoleString === 'student' && 'طالب'}
                  {userRoleString === 'teacher' && 'مدرس'}
                  {userRoleString === 'admin' && 'مشرف'}
                </p>
              </div>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              className="w-full text-xs border-border/50 hover:bg-primary/5"
            >
              <Settings className="h-3 w-3 ml-1" />
              الإعدادات
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
};

export default DashboardSidebar;