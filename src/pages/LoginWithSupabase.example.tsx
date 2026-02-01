// مثال على كيفية تحديث Login.tsx مع Supabase

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, Users, GraduationCap, AlertCircle, Loader } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { signIn, signUp } from "@/lib/supabaseClient";
import { Alert, AlertDescription } from "@/components/ui/alert";

const LoginExample = () => {
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "student" as "student" | "teacher"
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // معالج تسجيل الدخول مع Supabase
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (!loginData.email || !loginData.password) {
        setError("يرجى ملء جميع الحقول");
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
        // تم تسجيل الدخول بنجاح
        console.log("✅ تم تسجيل الدخول بنجاح:", data.user.email);
        
        // حفظ في localStorage لاستخدام لاحقاً (اختياري)
        localStorage.setItem('user_id', data.user.id);
        localStorage.setItem('user_email', data.user.email || '');
        
        // إعادة التوجيه إلى لوحة المعلومات
        navigate('/dashboard');
      }
    } catch (err) {
      console.error("❌ خطأ في تسجيل الدخول:", err);
      setError("حدث خطأ غير متوقع. يرجى المحاولة لاحقاً");
    } finally {
      setLoading(false);
    }
  };

  // معالج التسجيل الجديد مع Supabase
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // التحقق من البيانات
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
        console.log("✅ تم التسجيل بنجاح:", data.user.email);
        
        // رسالة نجاح
        setError(""); // مسح الخطأ
        alert("✅ تم التسجيل بنجاح! يرجى التحقق من بريدك الإلكتروني للتأكيد");
        
        // إعادة تعيين النموذج
        setRegisterData({
          name: "",
          email: "",
          password: "",
          confirmPassword: "",
          role: "student"
        });
      }
    } catch (err) {
      console.error("❌ خطأ في التسجيل:", err);
      setError("حدث خطأ غير متوقع. يرجى المحاولة لاحقاً");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-warm flex items-center justify-center p-4" dir="rtl">
      <div className="w-full max-w-md">
        {/* الشعار */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="bg-gradient-hero p-4 rounded-xl shadow-glow inline-block mb-4 animate-float glow-effect">
            <BookOpen className="h-10 w-10 text-primary-foreground animate-bounce-gentle" />
          </div>
          <h1 className="text-3xl font-bold gradient-text font-arabic-display">
            مشيخة التعليم الزيتوني
          </h1>
          <p className="text-muted-foreground font-arabic">منصة التعليم عن بعد</p>
        </div>

        <Card className="card-luxury shadow-elegant animate-scale-in glass-effect">
          <CardHeader>
            <CardTitle className="text-center gradient-text font-arabic-display">
              مرحباً بكم في المنصة التعليمية
            </CardTitle>
          </CardHeader>
          <CardContent>
            {/* عرض رسالة خطأ إذا وجدت */}
            {error && (
              <Alert variant="destructive" className="mb-4">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="login">تسجيل الدخول</TabsTrigger>
                <TabsTrigger value="register">إنشاء حساب</TabsTrigger>
              </TabsList>

              {/* تسجيل الدخول */}
              <TabsContent value="login" className="space-y-4 mt-6">
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="login-email">البريد الإلكتروني</Label>
                    <Input
                      id="login-email"
                      type="email"
                      placeholder="example@email.com"
                      value={loginData.email}
                      onChange={(e) =>
                        setLoginData({ ...loginData, email: e.target.value })
                      }
                      disabled={loading}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="login-password">كلمة المرور</Label>
                    <Input
                      id="login-password"
                      type="password"
                      placeholder="••••••••"
                      value={loginData.password}
                      onChange={(e) =>
                        setLoginData({ ...loginData, password: e.target.value })
                      }
                      disabled={loading}
                      required
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full hover:scale-105 shadow-glow"
                    variant="hero"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <Loader className="h-4 w-4 ml-2 animate-spin" />
                        جاري تسجيل الدخول...
                      </>
                    ) : (
                      "دخول للمنصة"
                    )}
                  </Button>
                </form>
              </TabsContent>

              {/* إنشاء حساب */}
              <TabsContent value="register" className="space-y-4 mt-6">
                <form onSubmit={handleRegister} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="register-name">الاسم الكامل</Label>
                    <Input
                      id="register-name"
                      type="text"
                      placeholder="أحمد محمد"
                      value={registerData.name}
                      onChange={(e) =>
                        setRegisterData({ ...registerData, name: e.target.value })
                      }
                      disabled={loading}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="register-email">البريد الإلكتروني</Label>
                    <Input
                      id="register-email"
                      type="email"
                      placeholder="example@email.com"
                      value={registerData.email}
                      onChange={(e) =>
                        setRegisterData({ ...registerData, email: e.target.value })
                      }
                      disabled={loading}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="register-role">نوع الحساب</Label>
                    <select
                      aria-label="اختر نوع الحساب"
                      id="register-role"
                      className="w-full px-3 py-2 border border-input rounded-md text-sm"
                      value={registerData.role}
                      onChange={(e) =>
                        setRegisterData({
                          ...registerData,
                          role: e.target.value as "student" | "teacher"
                        })
                      }
                      disabled={loading}
                    >
                      <option value="student">طالب</option>
                      <option value="teacher">مدرس</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="register-password">كلمة المرور</Label>
                    <Input
                      id="register-password"
                      type="password"
                      placeholder="••••••••"
                      value={registerData.password}
                      onChange={(e) =>
                        setRegisterData({
                          ...registerData,
                          password: e.target.value
                        })
                      }
                      disabled={loading}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="register-confirm">تأكيد كلمة المرور</Label>
                    <Input
                      id="register-confirm"
                      type="password"
                      placeholder="••••••••"
                      value={registerData.confirmPassword}
                      onChange={(e) =>
                        setRegisterData({
                          ...registerData,
                          confirmPassword: e.target.value
                        })
                      }
                      disabled={loading}
                      required
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full hover:scale-105 shadow-glow"
                    variant="hero"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <Loader className="h-4 w-4 ml-2 animate-spin" />
                        جاري إنشاء الحساب...
                      </>
                    ) : (
                      "إنشاء حساب جديد"
                    )}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default LoginExample;

/**
 * ملاحظات مهمة:
 * 
 * 1. قم بـ Copy هذا الكود واستبدل محتوى Login.tsx
 * 2. تأكد من تثبيت Supabase: npm install @supabase/supabase-js
 * 3. أضف .env.local مع بيانات Supabase
 * 4. تأكد من تفعيل Email Provider في Supabase Dashboard
 * 5. الآن جميع عمليات التسجيل ستُحفظ في Supabase
 */
