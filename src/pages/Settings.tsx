import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/lib/supabaseClient";
import { useToast } from "@/hooks/use-toast";
import {
    User,
    Settings as SettingsIcon,
    Bell,
    Lock,
    Shield,
    Globe,
    LogOut,
    Save,
    Camera,
    Loader
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const Settings = () => {
    const { user, loading: authLoading, signOut } = useAuth();
    const { toast } = useToast();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [profile, setProfile] = useState({
        full_name: "",
        email: "",
        phone: "",
        bio: "",
        avatar_url: ""
    });

    useEffect(() => {
        if (user) {
            setProfile({
                full_name: (user.user_metadata?.full_name as string) || (user.user_metadata?.name as string) || "",
                email: user.email || "",
                phone: (user.user_metadata?.phone as string) || "",
                bio: (user.user_metadata?.bio as string) || "",
                avatar_url: (user.user_metadata?.avatar_url as string) || ""
            });
        }
    }, [user]);

    const handleUpdateProfile = async () => {
        setLoading(true);
        try {
            const { error } = await supabase.auth.updateUser({
                data: {
                    full_name: profile.full_name,
                    phone: profile.phone,
                    bio: profile.bio
                }
            });

            if (error) throw error;

            // Update public users table as well
            const { error: dbError } = await supabase
                .from('users')
                .update({
                    full_name: profile.full_name,
                    phone: profile.phone,
                    bio: profile.bio
                })
                .eq('id', user?.id);

            if (dbError) throw dbError;

            toast({
                title: "تم تحديث الملف الشخصي",
                description: "تم حفظ التغييرات بنجاح.",
            });
        } catch (error: any) {
            toast({
                variant: "destructive",
                title: "خطأ في التحديث",
                description: error.message || "حدث خطأ غير متوقع.",
            });
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        await signOut();
        navigate('/login');
    };

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const handleUpdatePassword = async () => {
        if (!password) {
            toast({ variant: "destructive", title: "خطأ", description: "يرجى إدخال كلمة المرور." });
            return;
        }
        if (password !== confirmPassword) {
            toast({ variant: "destructive", title: "خطأ", description: "كلمات المرور غير متطابقة." });
            return;
        }

        setLoading(true);
        try {
            const { error } = await supabase.auth.updateUser({ password });
            if (error) throw error;

            toast({ title: "تم التحديث", description: "تم تغيير كلمة المرور بنجاح." });
            setPassword("");
            setConfirmPassword("");
        } catch (error: any) {
            toast({ variant: "destructive", title: "خطأ", description: error.message });
        } finally {
            setLoading(false);
        }
    };

    if (authLoading) return <div className="flex items-center justify-center min-h-screen"><Loader className="animate-spin" /></div>;

    return (
        <div className="min-h-screen bg-[#f8fafc] p-8 lg:p-12 font-arabic" dir="rtl">
            <div className="max-w-7xl mx-auto space-y-12">
                {/* Header Section - Pavilion of Sovereignty */}
                <div className="relative overflow-hidden rounded-[3rem] bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-primary p-12 lg:p-20 shadow-2xl group transition-all duration-700 hover:shadow-primary/20">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-30 mix-blend-overlay" />
                    <div className="absolute -top-24 -right-24 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] group-hover:bg-primary/30 transition-all duration-700" />
                    <div className="absolute -bottom-24 -left-24 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[100px]" />

                    <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-12 text-right">
                        <div className="space-y-6">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-primary-light text-xs font-bold tracking-widest uppercase mb-2">
                                <SettingsIcon className="h-4 w-4" />
                                رواق التخصيص والسيادة الرقمية
                            </div>
                            <h1 className="text-5xl lg:text-7xl font-black text-white font-arabic-display tracking-tight leading-tight">
                                إعدادات <span className="text-primary-light">الحساب</span> والمنصة
                            </h1>
                            <p className="text-blue-100/70 text-lg lg:text-2xl font-arabic max-w-4xl leading-relaxed">
                                تحكم كامل في هويتك الأكاديمية، خصوصية حسابك، وتخصيص تجربتك التعليمية داخل أروقة الأكاديمية.
                            </p>
                        </div>

                        <div className="flex flex-col items-center gap-6">
                            <div className="relative">
                                <div className="absolute inset-0 bg-primary/30 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-700" />
                                <div className="h-32 w-32 lg:h-44 lg:w-44 rounded-full border-[8px] border-white/10 backdrop-blur-xl overflow-hidden shadow-2xl relative z-10 group/avatar">
                                    {profile.avatar_url ? (
                                        <img src={profile.avatar_url} alt="Avatar" className="h-full w-full object-cover transition-transform duration-700 group-hover/avatar:scale-110" />
                                    ) : (
                                        <div className="h-full w-full bg-gradient-to-br from-slate-100/20 to-slate-200/20 flex items-center justify-center">
                                            <User className="h-16 w-16 text-white/40" />
                                        </div>
                                    )}
                                    <Button size="icon" variant="secondary" className="absolute bottom-2 right-2 rounded-xl h-10 w-10 shadow-2xl opacity-0 group-hover/avatar:opacity-100 transition-all duration-500 hover:scale-110">
                                        <Camera className="h-5 w-5" />
                                    </Button>
                                </div>
                            </div>
                            <Badge className="bg-primary-light text-primary border-0 font-arabic-display text-lg px-8 py-2 rounded-full shadow-xl">
                                {user?.user_metadata?.role === 'teacher' ? 'حضرة الأستاذ' : user?.user_metadata?.role === 'admin' ? 'مدير النظام' : 'طالب علم'}
                            </Badge>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
                    {/* Sidebar - Imperial Navigation */}
                    <div className="lg:col-span-1 space-y-6">
                        <Card className="border-0 bg-white/70 backdrop-blur-xl shadow-xl rounded-[2.5rem] p-4 overflow-hidden sticky top-32">
                            <div className="space-y-2">
                                {[
                                    { id: 'profile', label: 'الملف الشخصي', icon: User, active: true },
                                    { id: 'notifications', label: 'مركز الإشعارات', icon: Bell, active: false },
                                    { id: 'security', label: 'الأمان والخصوصية', icon: Lock, active: false },
                                    { id: 'language', label: 'اللغة والمنطقة', icon: Globe, active: false }
                                ].map((item) => (
                                    <Button
                                        key={item.id}
                                        variant="ghost"
                                        className={`w-full justify-start h-16 rounded-2xl gap-4 font-arabic text-lg transition-all duration-300 ${item.active ? 'bg-primary text-white shadow-lg shadow-primary/20 hover:bg-primary-dark' : 'text-slate-500 hover:bg-slate-50 hover:text-primary'}`}
                                    >
                                        <item.icon className="h-6 w-6" />
                                        {item.label}
                                    </Button>
                                ))}

                                <div className="pt-8 pb-4">
                                    <div className="h-px bg-slate-100 mx-4" />
                                </div>

                                <Button
                                    onClick={handleLogout}
                                    variant="ghost"
                                    className="w-full justify-start h-16 rounded-2xl gap-4 font-arabic text-lg text-red-500 hover:bg-red-50 hover:text-red-600 transition-all duration-300"
                                >
                                    <LogOut className="h-6 w-6" />
                                    تسجيل الخروج
                                </Button>
                            </div>
                        </Card>
                    </div>

                    {/* Main Content - Majestic Configuration */}
                    <div className="lg:col-span-3 space-y-8">
                        <Card className="border-0 bg-white/70 backdrop-blur-xl shadow-2xl rounded-[3rem] overflow-hidden">
                            <CardHeader className="p-12 pb-6">
                                <CardTitle className="text-4xl font-black text-slate-800 font-arabic-display">الهوية العلمية</CardTitle>
                                <CardDescription className="text-lg text-slate-400 font-arabic">إدارة بياناتك الشخصية وظهورك الرقمي في الأكاديمية</CardDescription>
                            </CardHeader>
                            <CardContent className="p-12 pt-6 space-y-10">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                    <div className="space-y-3">
                                        <label className="text-sm font-bold text-slate-500 mr-2 font-arabic tracking-widest uppercase">الاسم الكامل</label>
                                        <div className="relative group">
                                            <div className="absolute inset-y-0 right-0 pr-5 flex items-center pointer-events-none">
                                                <User className="h-5 w-5 text-slate-300 group-focus-within:text-primary transition-colors" />
                                            </div>
                                            <Input
                                                value={profile.full_name}
                                                onChange={(e) => setProfile({ ...profile, full_name: e.target.value })}
                                                placeholder="أدخل اسمك الكريم"
                                                className="h-16 pr-14 bg-slate-50/50 border-0 rounded-2xl text-lg font-arabic focus:bg-white transition-all shadow-inner focus:shadow-none"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <label className="text-sm font-bold text-slate-500 mr-2 font-arabic tracking-widest uppercase">البريد المؤسسي (للعرض فقط)</label>
                                        <div className="relative group">
                                            <div className="absolute inset-y-0 right-0 pr-5 flex items-center pointer-events-none">
                                                <Globe className="h-5 w-5 text-slate-300" />
                                            </div>
                                            <Input
                                                value={profile.email}
                                                disabled
                                                className="h-16 pr-14 bg-slate-100/50 border-0 rounded-2xl text-lg font-arabic grayscale opacity-60"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <label className="text-sm font-bold text-slate-500 mr-2 font-arabic tracking-widest uppercase">رقم الجوال</label>
                                        <Input
                                            value={profile.phone}
                                            onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                                            placeholder="+966 50 000 0000"
                                            className="h-16 bg-slate-50/50 border-0 rounded-2xl text-lg font-arabic shadow-inner"
                                        />
                                    </div>

                                    <div className="md:col-span-2 space-y-3">
                                        <label className="text-sm font-bold text-slate-500 mr-2 font-arabic tracking-widest uppercase">الترجمة الذاتية / النبذة</label>
                                        <Textarea
                                            value={profile.bio}
                                            onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                                            placeholder="اكتب نبذة مختصرة عن مسيرتك العلمية..."
                                            rows={5}
                                            className="bg-slate-50/50 border-0 rounded-[2rem] text-lg p-6 font-arabic shadow-inner"
                                        />
                                    </div>
                                </div>

                                <div className="flex justify-end gap-4 pt-6">
                                    <Button
                                        className="h-16 px-12 bg-primary hover:bg-primary-dark text-white rounded-2xl font-arabic-display text-xl shadow-xl shadow-primary/20 transition-all duration-500 group"
                                        onClick={handleUpdateProfile}
                                        disabled={loading}
                                    >
                                        {loading ? <Loader className="h-6 w-6 animate-spin ml-3" /> : <Save className="h-6 w-6 ml-3 group-hover:scale-110 transition-transform" />}
                                        اعتماد التغييرات
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="border-0 bg-white/70 backdrop-blur-xl shadow-2xl rounded-[3rem] overflow-hidden">
                            <CardHeader className="p-12 pb-6">
                                <CardTitle className="text-4xl font-black text-slate-800 font-arabic-display">حماية الحساب</CardTitle>
                                <CardDescription className="text-lg text-slate-400 font-arabic">تحديث كلمة المرور وإجراءات الأمان الأساسية</CardDescription>
                            </CardHeader>
                            <CardContent className="p-12 pt-6 space-y-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                    <div className="space-y-3">
                                        <label className="text-sm font-bold text-slate-500 mr-2 font-arabic tracking-widest uppercase">كلمة المرور الجديدة</label>
                                        <Input
                                            type="password"
                                            placeholder="••••••••"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            className="h-16 bg-slate-50/50 border-0 rounded-2xl text-lg font-arabic shadow-inner"
                                        />
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-sm font-bold text-slate-500 mr-2 font-arabic tracking-widest uppercase">تأكيد كلمة المرور</label>
                                        <Input
                                            type="password"
                                            placeholder="••••••••"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            className="h-16 bg-slate-50/50 border-0 rounded-2xl text-lg font-arabic shadow-inner"
                                        />
                                    </div>
                                </div>
                                <div className="flex justify-end pt-4">
                                    <Button
                                        variant="ghost"
                                        className="h-16 px-10 border-2 border-slate-100 hover:border-primary hover:text-primary rounded-2xl font-arabic-display text-lg text-slate-400 transition-all"
                                        onClick={handleUpdatePassword}
                                        disabled={loading}
                                    >
                                        {loading && <Loader className="h-5 w-5 animate-spin ml-3" />}
                                        تحديث ميثاق الدخول
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;
