import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, AlertCircle, CheckCircle, Loader2, GraduationCap, Users, Shield } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { signIn, signUp } from "@/lib/supabaseClient";
import { useAuth } from "@/hooks/useAuth";

const Login = () => {
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "student" as "student" | "teacher" | "admin"
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const navigate = useNavigate();
  const { ensureUserState } = useAuth();

  const handleDemoLogin = (role: 'student' | 'teacher' | 'admin') => {
    // Mock user data for demonstration
    const mockUser = {
      id: 'demo-user-id',
      email: `demo-${role}@example.com`,
      user_metadata: { role }
    };

    // Store in localStorage
    localStorage.setItem('user_id', mockUser.id);
    localStorage.setItem('user_email', mockUser.email);
    localStorage.setItem('user_authenticated', 'true');
    localStorage.setItem('user_role', role);

    // Navigate to appropriate dashboard
    let redirectPath = '/student-dashboard';
    switch (role) {
      case 'admin':
        redirectPath = '/admin-dashboard';
        break;
      case 'teacher':
        redirectPath = '/teacher-dashboard';
        break;
      case 'student':
      default:
        redirectPath = '/student-dashboard';
        break;
    }

    navigate(redirectPath);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (!loginData.email || !loginData.password) {
        setError("يرجى ملء جميع الحقول");
        return;
      }

      // Check if we're in mock mode
      if (import.meta.env.VITE_SUPABASE_URL?.includes('mock')) {
        setError("⚠️ النظام في وضع العرض. استخدم أزرار العرض أدناه للتجربة.");
        return;
      }

      const { data, error: authError } = await signIn(
        loginData.email,
        loginData.password
      );

      if (authError) {
        setError(authError.message || "خطأ في تسجيل الدخول");
        return;
      }

      if (data?.user) {
        localStorage.setItem('user_id', data.user.id);
        localStorage.setItem('user_email', data.user.email || '');
        localStorage.setItem('user_authenticated', 'true');

        const userRole = data.user.user_metadata?.role || 'student';
        localStorage.setItem('user_role', userRole as string);

        // Direct state synchronization with callback
        const isSynced = await ensureUserState(async () => {
          // Wait a bit to ensure the user object is properly updated
          await new Promise(resolve => setTimeout(resolve, 100));

          // Redirect to role-specific dashboard after successful sync
          const userRole = data.user.user_metadata?.role || 'student';
          let redirectPath = '/student-dashboard';

          switch (userRole) {
            case 'admin':
              redirectPath = '/admin-dashboard';
              break;
            case 'teacher':
              redirectPath = '/teacher-dashboard';
              break;
            case 'student':
            default:
              redirectPath = '/student-dashboard';
              break;
          }

          navigate(redirectPath);
        });

        if (!isSynced) {
          setError("فشل في مزامنة حالة المستخدم");
        }
      } else {
        setError("فشل في استرجاع بيانات المستخدم");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "حدث خطأ غير متوقع");
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      if (!registerData.name || !registerData.email || !registerData.password) {
        setError("يرجى ملء جميع الحقول");
        return;
      }

      if (registerData.password !== registerData.confirmPassword) {
        setError("كلمات المرور غير متطابقة");
        return;
      }

      if (registerData.password.length < 8) {
        setError("كلمة المرور يجب أن تكون 8 أحرف على الأقل");
        return;
      }

      const { data, error: authError } = await signUp(
        registerData.email,
        registerData.password,
        registerData.name,
        registerData.role
      );

      if (authError) {
        setError(authError.message || "خطأ في التسجيل");
        return;
      }

      if (data?.user) {
        setSuccess("✅ تم التسجيل بنجاح! يرجى التحقق من بريدك الإلكتروني");
        setRegisterData({
          name: "",
          email: "",
          password: "",
          confirmPassword: "",
          role: "student"
        });
      }
    } catch (err) {
      setError("حدث خطأ غير متوقع");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900" dir="rtl">
      {/* Left Side - Cinematic Visual (Mobile: Hidden or Background Overlay) */}
      <div className="relative hidden lg:flex lg:w-1/2 overflow-hidden items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-[10s] hover:scale-110"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1617364473143-8e8c2c75e3ba?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2000&q=80')` }} // Arabic/Islamic library background with traditional books and Arabic text
        />
        <div className="absolute inset-0 bg-gradient-to-l from-slate-900/90 via-slate-800/80 to-emerald-900/85" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-transparent mix-blend-overlay" />

        <div className="relative z-10 p-20 text-right max-w-4xl">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 text-primary-light text-sm font-bold tracking-widest uppercase mb-8">
            <GraduationCap className="h-5 w-5" />
            منارة العلم والعلماء
          </div>
          <h2 className="text-8xl font-black text-white font-arabic-display tracking-tight leading-tight mb-8">
            مشيخة التعليم <br />
            <span className="text-emerald-400 font-bold">الزيتوني الأصيل</span>
          </h2>
          <p className="text-white text-3xl font-medium font-arabic max-w-2xl leading-relaxed">
            "العلم حياة الإسلام وعماد الإيمان، ومن علم علماً أتم الله له أجره، ومن تعلم فعمل أورثه الله علم ما لم يعلم"
          </p>

          <div className="mt-12 flex items-center gap-8">
            <div className="flex flex-col">
              <span className="text-6xl font-black text-emerald-300">500+</span>
              <span className="text-emerald-100 font-arabic font-semibold">سنة من العطاء</span>
            </div>
            <div className="w-px h-12 bg-white/20" />
            <div className="flex flex-col">
              <span className="text-6xl font-black text-emerald-300">10k+</span>
              <span className="text-emerald-100 font-arabic font-semibold">طالب علم</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Authentication Form */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 lg:p-20 relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900">
        {/* Bubbles / Ornaments for mobile background */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px] -mr-48 -mt-48 lg:hidden" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-[100px] -ml-48 -mb-48 lg:hidden" />

        <div className="w-full max-w-lg relative z-10">
          {/* Header Mobile Only */}
          <div className="text-center mb-10 lg:mb-16">
            <div className="inline-block p-5 bg-gradient-to-br from-primary to-primary-dark rounded-[2rem] shadow-2xl shadow-primary/20 mb-6 group hover:scale-110 transition-transform duration-500">
              <BookOpen className="h-12 w-12 text-white animate-pulse" />
            </div>
            <h1 className="text-5xl lg:text-7xl font-black text-emerald-300 font-arabic-display mb-3">
              أهلاً بك في رحاب العلم
            </h1>
            <p className="text-slate-300 font-arabic text-xl font-medium">سجل دخولك لمتابعة مسيرتك التعليمية</p>
          </div>

          {/* Error/Success Notifications */}
          {(error || successMessage) && (
            <div className="mb-8 space-y-4 animate-fade-in">
              {error && (
                <Alert variant="destructive" className="bg-red-500/10 border-red-500/20 text-red-200 rounded-2xl">
                  <AlertCircle className="h-5 w-5" />
                  <AlertDescription className="font-arabic">{error}</AlertDescription>
                </Alert>
              )}
              {successMessage && (
                <Alert className="bg-emerald-500/10 border-emerald-500/20 text-emerald-200 rounded-2xl">
                  <CheckCircle className="h-5 w-5" />
                  <AlertDescription className="font-arabic">{successMessage}</AlertDescription>
                </Alert>
              )}
            </div>
          )}

          <Card className="border-0 bg-white/5 backdrop-blur-2xl shadow-2xl rounded-[2.5rem] border-t border-white/10 overflow-hidden">
            <CardContent className="p-8 lg:p-12">
              <Tabs defaultValue="login" className="w-full">
                <TabsList className="grid w-full grid-cols-2 bg-white/5 p-1.5 rounded-2xl mb-10 h-16">
                  <TabsTrigger
                    value="login"
                    disabled={loading}
                    className="rounded-xl font-arabic-display text-lg data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-lg"
                  >
                    تسجيل الدخول
                  </TabsTrigger>
                  <TabsTrigger
                    value="register"
                    disabled={loading}
                    className="rounded-xl font-arabic-display text-lg data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-lg"
                  >
                    إنشاء حساب
                  </TabsTrigger>
                </TabsList>

                {/* Login Form */}
                <TabsContent value="login" className="space-y-8 focus-visible:outline-none">
                  <form onSubmit={handleLogin} className="space-y-6">
                    <div className="space-y-3">
                      <Label htmlFor="login-email" className="text-slate-300 mr-1 font-arabic">البريد الإلكتروني</Label>
                      <Input
                        id="login-email"
                        type="email"
                        placeholder="example@zaytouna.edu"
                        className="h-14 bg-white/5 border-white/10 rounded-2xl text-white placeholder:text-slate-500 focus:ring-2 ring-primary/40 transition-all font-arabic"
                        value={loginData.email}
                        onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                        disabled={loading}
                        required
                      />
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="login-password" className="text-slate-300 mr-1 font-arabic">كلمة المرور</Label>
                        <Button variant="link" className="text-primary-light p-0 h-auto font-arabic text-sm hover:text-white transition-colors">نسيت كلمة المرور؟</Button>
                      </div>
                      <Input
                        id="login-password"
                        type="password"
                        placeholder="••••••••"
                        className="h-14 bg-white/5 border-white/10 rounded-2xl text-white placeholder:text-slate-500 focus:ring-2 ring-primary/40 transition-all font-arabic"
                        value={loginData.password}
                        onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                        disabled={loading}
                        required
                      />
                    </div>
                    <Button
                      type="submit"
                      className="w-full h-16 bg-primary hover:bg-primary-hover text-white rounded-2xl font-arabic-display text-xl shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all duration-500"
                      disabled={loading}
                    >
                      {loading ? (
                        <Loader2 className="h-6 w-6 animate-spin" />
                      ) : (
                        'دخول للمنصة التعليمية'
                      )}
                    </Button>
                  </form>

                  {/* Demo/Preview Access */}
                  <div className="pt-8 border-t border-white/5 text-center">
                    <p className="text-slate-500 font-arabic text-sm mb-6">أو الدخول السريع للمعاينة</p>
                    <div className="grid grid-cols-3 gap-3">
                      {['student', 'teacher', 'admin'].map((role) => (
                        <Button
                          key={role}
                          variant="outline"
                          className="h-auto py-4 border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white rounded-2xl transition-all flex flex-col gap-2 group"
                          onClick={() => handleDemoLogin(role as any)}
                        >
                          {role === 'student' && <GraduationCap className="h-6 w-6 group-hover:text-primary transition-colors" />}
                          {role === 'teacher' && <Users className="h-6 w-6 group-hover:text-primary transition-colors" />}
                          {role === 'admin' && <Shield className="h-6 w-6 group-hover:text-primary transition-colors" />}
                          <span className="text-xs font-arabic">{role === 'student' ? 'طالب' : role === 'teacher' ? 'مدرس' : 'مشرف'}</span>
                        </Button>
                      ))}
                    </div>
                  </div>
                </TabsContent>

                {/* Register Form */}
                <TabsContent value="register" className="space-y-8 focus-visible:outline-none">
                  <form onSubmit={handleRegister} className="space-y-5">
                    <div className="space-y-2">
                      <Label htmlFor="register-name" className="text-slate-300 mr-1 font-arabic">الاسم الكامل</Label>
                      <Input
                        id="register-name"
                        className="h-14 bg-white/5 border-white/10 rounded-2xl text-white font-arabic"
                        placeholder="الاسم الثلاثي"
                        value={registerData.name}
                        onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })}
                        disabled={loading}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="register-email" className="text-slate-300 mr-1 font-arabic">البريد الإلكتروني</Label>
                      <Input
                        id="register-email"
                        type="email"
                        className="h-14 bg-white/5 border-white/10 rounded-2xl text-white font-arabic"
                        placeholder="example@zaytouna.edu"
                        value={registerData.email}
                        onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                        disabled={loading}
                        required
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="register-password" className="text-slate-300 mr-1 font-arabic">كلمة المرور</Label>
                        <Input
                          id="register-password"
                          type="password"
                          className="h-14 bg-white/5 border-white/10 rounded-2xl text-white"
                          value={registerData.password}
                          onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                          disabled={loading}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="confirm-password" className="text-slate-300 mr-1 font-arabic">تأكيد المرور</Label>
                        <Input
                          id="confirm-password"
                          type="password"
                          className="h-14 bg-white/5 border-white/10 rounded-2xl text-white"
                          value={registerData.confirmPassword}
                          onChange={(e) => setRegisterData({ ...registerData, confirmPassword: e.target.value })}
                          disabled={loading}
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Label className="text-slate-300 mr-1 font-arabic">نوع الانتساب</Label>
                      <div className="grid grid-cols-3 gap-3">
                        {['student', 'teacher', 'admin'].map((role) => (
                          <div
                            key={role}
                            onClick={() => setRegisterData({ ...registerData, role: role as any })}
                            className={`cursor-pointer p-4 rounded-2xl border transition-all flex flex-col items-center gap-2 ${registerData.role === role
                                ? 'bg-primary border-primary text-white shadow-lg'
                                : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10'
                              }`}
                          >
                            {role === 'student' && <GraduationCap className="h-6 w-6" />}
                            {role === 'teacher' && <Users className="h-6 w-6" />}
                            {role === 'admin' && <Shield className="h-6 w-6" />}
                            <span className="text-[10px] font-bold uppercase tracking-wider">{role === 'student' ? 'طالب' : role === 'teacher' ? 'مدرس' : 'مشرف'}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Button
                      type="submit"
                      className="w-full h-16 bg-primary hover:bg-primary-hover text-white rounded-2xl font-arabic-display text-xl shadow-xl shadow-primary/20 mt-4"
                      disabled={loading}
                    >
                      {loading ? <Loader2 className="h-6 w-6 animate-spin" /> : 'إنشاء حساب جديد'}
                    </Button>
                  </form>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          <p className="text-center mt-12 text-slate-500 font-arabic text-sm">
            بالتسجيل في المنصة التعليمية، أنتم توافقون على <br />
            <Button variant="link" className="text-primary-light p-0 h-auto">شروط الاستخدام</Button> و <Button variant="link" className="text-primary-light p-0 h-auto">سياسة الخصوصية</Button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
