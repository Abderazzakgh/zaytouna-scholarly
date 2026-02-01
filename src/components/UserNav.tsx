import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User, Settings, LogOut, Bell, Shield, BookOpen } from "lucide-react";

export function UserNav() {
    const { user, signOut } = useAuth();
    const navigate = useNavigate();

    if (!user) return null;

    const fullName = (user.user_metadata?.full_name as string) || (user.user_metadata?.name as string) || "مستخدم";
    const email = user.email;
    const role = user.user_metadata?.role || "student";
    const avatarUrl = user.user_metadata?.avatar_url as string || "";

    const handleSignOut = async () => {
        await signOut();
        navigate("/");
    };

    return (
        <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="relative text-gray-600 hover:text-emerald-600" onClick={() => navigate('/communications')}>
                <Bell className="h-5 w-5" />
                <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full border-2 border-white"></span>
            </Button>

            <DropdownMenu dir="rtl">
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-10 w-10 rounded-full border-2 border-emerald-100 hover:border-emerald-300 transition-all">
                        <Avatar className="h-9 w-9">
                            <AvatarImage src={avatarUrl} alt={fullName} />
                            <AvatarFallback className="bg-emerald-50 text-emerald-700 font-bold">
                                {fullName.substring(0, 2)}
                            </AvatarFallback>
                        </Avatar>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                    <DropdownMenuLabel className="font-normal">
                        <div className="flex flex-col space-y-1 text-right">
                            <p className="text-sm font-bold leading-none text-emerald-900">{fullName}</p>
                            <p className="text-xs leading-none text-emerald-600">{email}</p>
                        </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuGroup>
                        <DropdownMenuItem className="text-right justify-end cursor-pointer gap-2" onClick={() => navigate('/settings')}>
                            <User className="h-4 w-4" />
                            <span>الملف الشخصي</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-right justify-end cursor-pointer gap-2" onClick={() => navigate('/settings')}>
                            <Settings className="h-4 w-4" />
                            <span>الإعدادات</span>
                        </DropdownMenuItem>
                        {role === 'admin' && (
                            <DropdownMenuItem className="text-right justify-end cursor-pointer gap-2" onClick={() => navigate('/admin-dashboard')}>
                                <Shield className="h-4 w-4" />
                                <span>لوحة التحكم</span>
                            </DropdownMenuItem>
                        )}
                        {role === 'teacher' && (
                            <DropdownMenuItem className="text-right justify-end cursor-pointer gap-2" onClick={() => navigate('/teacher-dashboard')}>
                                <BookOpen className="h-4 w-4" />
                                <span>لوحة المعلم</span>
                            </DropdownMenuItem>
                        )}
                    </DropdownMenuGroup>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-right justify-end cursor-pointer gap-2 text-red-600 focus:text-red-700 focus:bg-red-50" onClick={handleSignOut}>
                        <LogOut className="h-4 w-4" />
                        <span>تسجيل الخروج</span>
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    );
}
