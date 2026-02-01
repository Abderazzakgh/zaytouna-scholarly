import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useUsers } from "@/hooks/useSupabaseData";
import { supabase } from "@/lib/supabaseClient";
import {
  Users,
  UserPlus,
  Search,
  Edit,
  Trash2,
  Crown,
  GraduationCap,
  UserCheck,
  BookOpen,
  TrendingUp,
  AlertCircle,
  Loader
} from "lucide-react";

const UserManagement = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRole, setSelectedRole] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();
  const { users, loading, error, refetch } = useUsers();

  const roles = [
    { value: "all", label: "جميع الأدوار" },
    { value: "admin", label: "مدير" },
    { value: "teacher", label: "مدرس" },
    { value: "student", label: "طالب" }
  ];

  const statuses = [
    { value: "all", label: "جميع الحالات" },
    { value: "active", label: "نشط" },
    { value: "inactive", label: "غير نشط" }
  ];

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "admin": return <Crown className="h-4 w-4" />;
      case "teacher": return <GraduationCap className="h-4 w-4" />;
      case "student": return <BookOpen className="h-4 w-4" />;
      default: return <Users className="h-4 w-4" />;
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case "admin": return "bg-gradient-to-r from-purple-500 to-purple-600";
      case "teacher": return "bg-gradient-to-r from-blue-500 to-blue-600";
      case "student": return "bg-gradient-to-r from-green-500 to-green-600";
      default: return "bg-gradient-to-r from-gray-500 to-gray-600";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-gradient-to-r from-emerald-500 to-emerald-600";
      case "inactive": return "bg-gradient-to-r from-red-500 to-red-600";
      default: return "bg-gradient-to-r from-gray-500 to-gray-600";
    }
  };

  const filteredUsers = (users || []).filter(u => {
    const name = (u.full_name || "").toLowerCase();
    const email = (u.email || "").toLowerCase();
    const search = searchTerm.toLowerCase();

    const matchesSearch = name.includes(search) || email.includes(search);
    const matchesRole = selectedRole === "all" || u.role === selectedRole;
    const matchesStatus = selectedStatus === "all" || (u.status || "active") === selectedStatus;

    return matchesSearch && matchesRole && matchesStatus;
  });

  const handleDeleteUser = async (userId: string) => {
    if (!confirm("هل أنت متأكد من حذف هذا المستخدم؟")) return;

    setIsProcessing(true);
    try {
      const { error } = await supabase.from('users').delete().eq('id', userId);
      if (error) throw error;

      toast({
        title: "تم الحذف",
        description: "تم حذف المستخدم بنجاح"
      });
      refetch();
    } catch (err) {
      toast({
        title: "خطأ",
        description: "فشل حذف المستخدم",
        variant: "destructive"
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const stats = {
    total: (users || []).length,
    admins: (users || []).filter((u: any) => u.role === "admin").length,
    instructors: (users || []).filter((u: any) => u.role === "teacher").length,
    students: (users || []).filter((u: any) => u.role === "student").length
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background" dir="rtl">
        <div className="text-center space-y-4">
          <Loader className="h-12 w-12 animate-spin text-primary mx-auto" />
          <p className="text-muted-foreground font-arabic">جاري تحميل بيانات المستخدمين...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] p-8 lg:p-12" dir="rtl">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header Section - The Digital Chancellery */}
        <div className="relative overflow-hidden rounded-[3rem] bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-primary p-12 lg:p-20 shadow-2xl group transition-all duration-700 hover:shadow-primary/20">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 mix-blend-overlay" />
          <div className="absolute -top-24 -right-24 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] group-hover:bg-primary/30 transition-all duration-700" />
          <div className="absolute -bottom-24 -left-24 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[100px]" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-12 text-right">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-primary-light text-xs font-bold tracking-widest uppercase mb-2">
                <Crown className="h-4 w-4" />
                رواق الإدارة والتحكم المركزي
              </div>
              <h1 className="text-5xl lg:text-7xl font-black text-white font-arabic-display tracking-tight leading-tight">
                إدارة <span className="text-primary-light">الكوادر</span> البشرية
              </h1>
              <p className="text-blue-100/70 text-lg lg:text-2xl font-arabic max-w-4xl leading-relaxed">
                تنظيم الأدوار الأكاديمية، إدارة صلاحيات الوصول، والتحكم في الهيكل الإداري للمنصة بأعلى معايير الدقة والاحترافية.
              </p>
            </div>

            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-white hover:bg-white/90 text-[#0f172a] font-arabic-display text-xl px-12 py-10 rounded-[2.5rem] shadow-2xl hover:scale-105 transition-all duration-500 group">
                  <UserPlus className="h-6 w-6 ml-4 group-hover:rotate-12 transition-transform duration-500" />
                  قيد عضو جديد
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-xl bg-white/95 backdrop-blur-xl border-0 rounded-[3rem] p-10 shadow-2xl" dir="rtl">
                <DialogHeader className="mb-8">
                  <DialogTitle className="text-4xl font-black text-slate-800 font-arabic-display text-right">قيد مستخدم جديد في النظام</DialogTitle>
                </DialogHeader>
                <div className="space-y-8">
                  <div className="space-y-3">
                    <Label className="text-slate-500 font-arabic font-bold mr-2">الاسم الكامل</Label>
                    <Input placeholder="أدخل اسم العضو" className="h-16 bg-slate-50 border-0 rounded-2xl text-lg font-arabic" />
                  </div>
                  <div className="space-y-3">
                    <Label className="text-slate-500 font-arabic font-bold mr-2">البريد الإلكتروني المؤسسي</Label>
                    <Input type="email" placeholder="example@zaytouna.edu" className="h-16 bg-slate-50 border-0 rounded-2xl text-lg font-arabic" />
                  </div>
                  <div className="space-y-3">
                    <Label className="text-slate-500 font-arabic font-bold mr-2">الرتبة الأكاديمية</Label>
                    <Select>
                      <SelectTrigger className="h-16 bg-slate-50 border-0 rounded-2xl text-lg font-arabic">
                        <SelectValue placeholder="اختر الرتبة" />
                      </SelectTrigger>
                      <SelectContent className="rounded-2xl font-arabic">
                        <SelectItem value="student">طالب علم</SelectItem>
                        <SelectItem value="teacher">أستاذ محاضر</SelectItem>
                        <SelectItem value="admin">مدير نظام</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button className="w-full h-20 bg-primary hover:bg-primary-dark text-white rounded-[2rem] font-arabic-display text-2xl shadow-xl shadow-primary/20 transition-all duration-500">
                    تأكيد القيد في السجل
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Statistics Section - Imperial Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { label: 'إجمالي الأعضاء', value: stats.total, icon: Users, color: 'blue' },
            { label: 'المديرون الأساسيون', value: stats.admins, icon: Crown, color: 'purple' },
            { label: 'الهيئة التدريسية', value: stats.instructors, icon: GraduationCap, color: 'emerald' },
            { label: 'طلاب الأكاديمية', value: stats.students, icon: BookOpen, color: 'amber' }
          ].map((stat, idx) => (
            <Card key={idx} className="relative overflow-hidden border-0 bg-white shadow-xl rounded-[2.5rem] hover:-translate-y-2 transition-all duration-500 group">
              <div className={`absolute inset-0 bg-gradient-to-br from-${stat.color}-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity`} />
              <CardContent className="p-10 flex flex-col items-center text-center space-y-4">
                <div className={`p-5 bg-${stat.color}-50 rounded-3xl text-${stat.color}-600 group-hover:scale-110 transition-transform duration-500`}>
                  <stat.icon className="h-8 w-8" />
                </div>
                <div className="space-y-1">
                  <p className="text-4xl font-black text-slate-800 font-arabic-display">{stat.value}</p>
                  <p className="text-xs font-bold text-slate-400 font-arabic uppercase tracking-widest">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Filters */}
        <Card className="border-0 bg-white/40 backdrop-blur-lg shadow-xl rounded-3xl border-t border-white/40 overflow-hidden">
          <CardContent className="p-8">
            <div className="flex flex-col lg:flex-row gap-6">
              <div className="flex-1 relative">
                <div className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-primary/5 rounded-xl">
                  <Search className="h-5 w-5 text-primary/60" />
                </div>
                <Input
                  placeholder="ابحث عن اسم، بريد إلكتروني، أو رقم تعريفي..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pr-14 h-14 bg-white/50 border-white/20 focus:bg-white text-right font-arabic text-lg rounded-2xl shadow-inner"
                />
              </div>

              <div className="flex flex-wrap gap-4">
                <Select value={selectedRole} onValueChange={setSelectedRole}>
                  <SelectTrigger className="w-full lg:w-56 h-14 bg-white/50 border-white/20 rounded-2xl text-right font-arabic text-lg shadow-sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-2xl border-white/20">
                    {roles.map(role => (
                      <SelectItem key={role.value} value={role.value} className="text-right font-arabic py-3">
                        {role.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger className="w-full lg:w-56 h-14 bg-white/50 border-white/20 rounded-2xl text-right font-arabic text-lg shadow-sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-2xl border-white/20">
                    {statuses.map(status => (
                      <SelectItem key={status.value} value={status.value} className="text-right font-arabic py-3">
                        {status.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Users Table */}
        <Card className="border-0 bg-white/80 backdrop-blur-sm shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-arabic-display justify-end">
              قائمة المستخدمين ({filteredUsers.length})
              <Users className="h-5 w-5 text-primary" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredUsers.length === 0 ? (
                <div className="text-center py-12">
                  <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground font-arabic">لم يتم العثور على مستخدمين يطابقون البحث</p>
                </div>
              ) : (
                filteredUsers.map((u: any) => (
                  <Card key={u.id} className="group overflow-hidden border-0 bg-white shadow-lg rounded-[3rem] hover:shadow-2xl transition-all duration-700 hover:-translate-y-2">
                    <CardContent className="p-0">
                      <div className="flex flex-col lg:flex-row items-center p-8 lg:p-12 gap-10">
                        <div className="relative">
                          <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-700" />
                          <Avatar className="h-28 w-28 lg:h-36 lg:w-36 border-[6px] border-white shadow-2xl relative z-10 group-hover:scale-105 transition-transform duration-500">
                            <AvatarImage src={u.avatar_url} />
                            <AvatarFallback className="bg-gradient-to-br from-slate-100 to-slate-200 text-slate-800 font-black text-3xl">
                              {(u.full_name || u.email || "U").slice(0, 2).toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          <div className={`absolute bottom-2 right-2 h-8 w-8 rounded-full border-4 border-white shadow-xl z-20 ${u.status === 'inactive' ? 'bg-red-500' : 'bg-emerald-500'}`} />
                        </div>

                        <div className="flex-1 space-y-4 text-center lg:text-right">
                          <div className="space-y-1">
                            <h3 className="text-3xl lg:text-4xl font-black font-arabic-display text-slate-800 group-hover:text-primary transition-colors">
                              {u.full_name || u.email}
                            </h3>
                            <p className="text-slate-400 font-arabic text-lg">{u.email}</p>
                          </div>
                          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                            <Badge className={`${getRoleColor(u.role)} text-white border-0 font-arabic px-6 py-2 rounded-full shadow-lg text-sm`}>
                              <span className="flex items-center gap-2">
                                {getRoleIcon(u.role)}
                                {u.role === "admin" ? "مدير نظام" :
                                  u.role === "teacher" ? "أستاذ محاضر" : "طالب علم"}
                              </span>
                            </Badge>
                            <Badge variant="outline" className={`font-arabic border-2 px-6 py-2 rounded-full text-sm ${u.status === 'inactive' ? 'border-red-100 text-red-600 bg-red-50' : 'border-emerald-100 text-emerald-600 bg-emerald-50'}`}>
                              {(u.status || "active") === "active" ? "حساب نشط" : "حساب معلق"}
                            </Badge>
                          </div>
                        </div>

                        <div className="flex items-center gap-4">
                          <Button variant="outline" className="h-16 w-16 rounded-2xl border-slate-100 hover:border-primary hover:text-primary text-slate-400 border-2 transition-all">
                            <Edit className="h-6 w-6" />
                          </Button>
                          <Button
                            variant="outline"
                            className="h-16 w-16 rounded-2xl border-slate-100 hover:border-red-500 hover:text-red-500 text-slate-400 border-2 transition-all"
                            onClick={() => handleDeleteUser(u.id)}
                            disabled={isProcessing}
                          >
                            <Trash2 className="h-6 w-6" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default UserManagement;