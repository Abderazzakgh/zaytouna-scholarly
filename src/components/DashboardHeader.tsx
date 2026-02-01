import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Bell, 
  Settings, 
  LogOut,
  GraduationCap,
  Users,
  Shield
} from "lucide-react";

interface DashboardHeaderProps {
  user: any;
  role: 'student' | 'teacher' | 'admin';
  title: string;
  subtitle: string;
  notificationsCount?: number;
  onLogout: () => void;
}

const DashboardHeader = ({ 
  user, 
  role, 
  title, 
  subtitle, 
  notificationsCount = 0,
  onLogout 
}: DashboardHeaderProps) => {
  // Role-specific styling
  const roleStyles = {
    student: {
      gradient: "from-blue-600 to-indigo-700",
      bgColor: "bg-blue-500",
      textColor: "text-blue-100",
      icon: GraduationCap,
      roleName: "طالب"
    },
    teacher: {
      gradient: "from-emerald-600 to-green-700",
      bgColor: "bg-emerald-500",
      textColor: "text-emerald-100",
      icon: Users,
      roleName: "مدرس"
    },
    admin: {
      gradient: "from-purple-600 to-indigo-700",
      bgColor: "bg-purple-500",
      textColor: "text-purple-100",
      icon: Shield,
      roleName: "مشرف"
    }
  };

  const style = roleStyles[role];
  const IconComponent = style.icon;

  return (
    <header className={`bg-gradient-to-r ${style.gradient} text-white shadow-xl`}>
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl shadow-lg">
              <IconComponent className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold font-arabic-display tracking-tight">
                {title}
              </h1>
              <p className={`font-medium ${style.textColor}`}>{subtitle}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative">
              <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
                <Bell className="h-5 w-5" />
                {notificationsCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {notificationsCount}
                  </Badge>
                )}
              </Button>
            </div>
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
              <Settings className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-xl">
              <Avatar className="h-10 w-10 border-2 border-white/30">
                <AvatarImage src="" alt={user?.email || ""} />
                <AvatarFallback className={`${style.bgColor} text-white font-bold`}>
                  {user?.email?.charAt(0).toUpperCase() || "U"}
                </AvatarFallback>
              </Avatar>
              <div className="text-right">
                <p className="font-semibold">{user?.email?.split('@')[0] || "مستخدم"}</p>
                <p className={`${style.textColor} text-sm`}>{style.roleName}</p>
              </div>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              className="border-white/30 text-white hover:bg-white/10"
              onClick={onLogout}
            >
              <LogOut className="h-4 w-4 ml-2" />
              خروج
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;