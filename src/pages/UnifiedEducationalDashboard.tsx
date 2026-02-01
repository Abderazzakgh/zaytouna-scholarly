import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import TopNavbar from "@/components/TopNavbar";
import {
  BookOpen,
  Users,
  UserCheck,
  UserPlus,
  GraduationCap,
  Shield,
  BarChart3,
  FileText,
  Calendar,
  TrendingUp,
  Award,
  Clock,
  CheckCircle,
  AlertCircle,
  Loader,
  Star,
  Video,
  ClipboardList,
  Plus,
  ArrowRight,
  ChevronLeft,
  LayoutDashboard,
  BrainCircuit,
  ScrollText,
  Target,
  MessageSquare
} from "lucide-react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import {
  useStudentTeacherRelationships,
  useAssignments,
  useCourseAnalytics,
  Course,
  Assignment
} from "@/hooks/useEducationalSystem";
import { useLiveStreams } from "@/hooks/useSupabaseData";

const UnifiedEducationalDashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, loading: authLoading, error: authError } = useAuth();

  // Get user role from metadata or localStorage
  const userRole = user?.user_metadata?.role || localStorage.getItem('user_role') || 'student';

  // Extract user ID with proper typing
  const userId = user?.id as string | undefined;

  const {
    myStudents,
    myTeachers,
    myCourses,
    myEnrollments,
    loading: relationshipsLoading
  } = useStudentTeacherRelationships(userId as string, userRole as string);

  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
  const {
    assignments,
    submissions,
    loading: assignmentsLoading
  } = useAssignments(selectedCourse || undefined, userId as string, userRole as string);

  const { streams, loading: streamsLoading } = useLiveStreams();
  const liveStreamsCount = streams.filter(s => s.status === 'live').length;

  // Auto-select first course for teachers/admins
  useEffect(() => {
    if ((userRole === 'teacher' || userRole === 'admin') && myCourses.length > 0 && !selectedCourse) {
      setSelectedCourse(myCourses[0].id);
    }
  }, [myCourses, userRole, selectedCourse]);

  // Authentication guard
  useEffect(() => {
    if (!authLoading && !user) {
      const storedUserId = localStorage.getItem('user_id');
      if (!storedUserId) {
        navigate('/login');
      }
    }
  }, [authLoading, user, navigate]);

  if (authLoading || relationshipsLoading) {
    return (
      <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center font-arabic" dir="rtl">
        <div className="text-center space-y-6">
          <div className="h-20 w-20 mx-auto relative">
            <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping" />
            <div className="relative h-full w-full bg-white rounded-full shadow-xl flex items-center justify-center">
              <LayoutDashboard className="h-10 w-10 text-primary animate-pulse" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-800 font-arabic-display">جاري تحضير مجمع العلوم...</p>
        </div>
      </div>
    );
  }

  if (authError || !user) {
    return (
      <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center p-8 font-arabic" dir="rtl">
        <Card className="max-w-md w-full p-12 text-center rounded-[3rem] border-0 shadow-2xl">
          <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-6" />
          <h2 className="text-2xl font-black text-slate-800 mb-4">تعذر الدخول للمجمع</h2>
          <p className="text-slate-500 mb-8">يرجى التحقق من هويتك الرسمية والمحاولة مرة أخرى</p>
          <Button onClick={() => navigate('/login')} className="w-full h-16 rounded-2xl bg-primary text-white text-lg font-bold">تسجيل الدخول</Button>
        </Card>
      </div>
    );
  }

  const stats = {
    students: myStudents.length,
    teachers: myTeachers.length,
    courses: myCourses.length,
    enrollments: myEnrollments.length,
    assignments: assignments.length,
    submissions: submissions.length,
    pendingSubmissions: submissions.filter(s => s.status === 'submitted' && s.grade === null).length,
    completedAssignments: submissions.filter(s => s.grade !== null).length
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] font-arabic" dir="rtl">
      <TopNavbar user={user} role={userRole as any} />

      <div className="p-8 lg:p-12 space-y-12 max-w-[1600px] mx-auto">
        {/* Header Section - Imperial Dashboard */}
        <div className="relative overflow-hidden rounded-[4rem] bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-primary p-12 lg:p-20 shadow-2xl group transition-all duration-700">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-30 mix-blend-overlay" />
          <div className="absolute -top-24 -right-24 w-[700px] h-[700px] bg-primary/20 rounded-full blur-[150px] group-hover:bg-primary/30 transition-all duration-700" />
          <div className="absolute -bottom-24 -left-24 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px]" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-12 text-right">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-primary-light text-sm font-bold tracking-widest uppercase">
                {userRole === 'teacher' ? <Shield className="h-4 w-4" /> : <GraduationCap className="h-4 w-4" />}
                {userRole === 'teacher' ? 'رواق الأستاذ والمربي' : 'رواق طالب العلم والتحصيل'}
              </div>
              <h1 className="text-5xl lg:text-7xl font-black text-white font-arabic-display tracking-tight leading-tight">
                أهلاً بك في <span className="text-primary-light">مجمع</span> العلوم
              </h1>
              <p className="text-blue-100/70 text-xl lg:text-3xl font-arabic max-w-4xl leading-relaxed">
                {userRole === 'teacher'
                  ? 'قم بإدارة حلقات العلم، ومتابعة تقدم الطلاب، ونشر المعرفة الأصيلة في أروقة الزيتونة.'
                  : 'تابع رحلتك العلمية، وحافظ على ورد التحصيل، وتواصل مع شيوخك لترتقي في مراتب العلم.'}
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <Badge className="bg-white/10 backdrop-blur-xl border-white/20 text-white px-8 py-3 rounded-2xl text-lg font-bold">
                  {userRole === 'teacher' ? 'حضرة الأستاذ' : 'طالب علم رصين'}
                </Badge>
                <Badge className="bg-primary-light/20 backdrop-blur-xl border-primary-light/20 text-primary-light px-8 py-3 rounded-2xl text-lg font-bold">
                  {stats.courses} {userRole === 'student' ? 'مادة مسجلة' : 'دورة تحت الإشراف'}
                </Badge>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center">
              <div className="relative group/avatar">
                <div className="absolute inset-0 bg-primary/40 rounded-full blur-3xl group-hover/avatar:scale-125 transition-transform duration-700" />
                <div className="h-48 w-48 lg:h-64 lg:w-64 rounded-full border-[10px] border-white/10 backdrop-blur-2xl overflow-hidden shadow-2xl relative z-10 transition-transform duration-700 group-hover/avatar:scale-[1.05]">
                  {user.user_metadata?.avatar_url ? (
                    <img src={user.user_metadata.avatar_url} alt="Profile" className="h-full w-full object-cover" />
                  ) : (
                    <div className="h-full w-full bg-gradient-to-br from-slate-200/20 to-slate-300/20 flex items-center justify-center">
                      <Users className="h-24 w-24 text-white/40" />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Cinematic Metrics Bar */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { label: userRole === 'student' ? 'المواد النشطة' : 'طلابي', value: userRole === 'student' ? stats.enrollments : stats.students, icon: BookOpen, color: 'from-blue-500 to-indigo-600' },
            { label: userRole === 'student' ? 'الواجبات' : 'التكاليف المعلقة', value: userRole === 'student' ? stats.submissions : stats.pendingSubmissions, icon: ScrollText, color: 'from-emerald-500 to-teal-600' },
            { label: 'ساعات الحضور', value: '124', icon: Clock, color: 'from-amber-500 to-orange-600' },
            { label: 'المرتبة العلمية', value: 'أ', icon: TrendingUp, color: 'from-purple-500 to-pink-600' }
          ].map((metric, i) => (
            <Card key={i} className="group overflow-hidden border-0 bg-white shadow-xl rounded-[2.5rem] hover:shadow-2xl transition-all duration-700 hover:-translate-y-2">
              <CardContent className="p-8 flex items-center justify-between relative">
                <div className={`absolute top-0 right-0 w-2 h-full bg-gradient-to-b ${metric.color}`} />
                <div className="space-y-4">
                  <p className="text-slate-400 font-bold text-sm lg:text-xs uppercase tracking-widest">{metric.label}</p>
                  <h4 className="text-4xl font-black text-slate-800 font-arabic-display">{metric.value}</h4>
                </div>
                <div className={`h-16 w-16 rounded-3xl bg-gradient-to-br ${metric.color} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                  <metric.icon className="h-8 w-8" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Grid: Insights & Navigation */}
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Section 1: Academic Focus */}
          <div className="lg:col-span-8 space-y-12">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-black text-slate-800 font-arabic-display flex items-center gap-4">
                <BrainCircuit className="h-8 w-8 text-primary" />
                المسارات العلمية الحالية
              </h2>
              <Button variant="ghost" asChild className="text-primary font-bold hover:bg-primary/5">
                <Link to="/courses">عرض الخزانة كاملة <ChevronLeft className="h-5 w-5 mr-1" /></Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {myCourses.slice(0, 4).map((course: Course) => (
                <Card key={course.id} className="group border-0 bg-white shadow-xl rounded-[3rem] overflow-hidden hover:shadow-2xl transition-all duration-700 hover:-translate-y-2">
                  <div className="p-10 space-y-8">
                    <div className="flex items-start justify-between">
                      <div className="h-16 w-16 rounded-3xl bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500">
                        <ScrollText className="h-8 w-8" />
                      </div>
                      <Badge className="bg-slate-50 text-slate-400 border-0 px-4 py-2 rounded-xl font-bold uppercase tracking-widest text-[10px]">
                        {course.level}
                      </Badge>
                    </div>
                    <div className="space-y-3">
                      <h3 className="text-2xl font-black text-slate-800 font-arabic-display group-hover:text-primary transition-colors line-clamp-1">{course.title}</h3>
                      <p className="text-slate-500 font-arabic text-sm lg:text-xs line-clamp-2 leading-relaxed">{course.description}</p>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between text-xs font-bold text-slate-400 mb-1">
                        <span>التقدم العلمي</span>
                        <span className="text-primary">65%</span>
                      </div>
                      <div className="h-3 bg-slate-50 rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full transition-all duration-1000" style={{ width: '65%' }} />
                      </div>
                    </div>
                    <Button className="w-full h-14 rounded-2xl bg-slate-50 hover:bg-primary hover:text-white text-slate-600 font-bold text-lg transition-all group/btn">
                      مواصلة التحصيل
                      <ArrowRight className="h-5 w-5 mr-2 group-hover/btn:translate-x-2 transition-transform" />
                    </Button>
                  </div>
                </Card>
              ))}
              {myCourses.length === 0 && (
                <div className="col-span-2 p-20 text-center bg-white rounded-[4rem] shadow-xl border border-dashed border-slate-200">
                  <BookOpen className="h-20 w-20 text-slate-200 mx-auto mb-6" />
                  <p className="text-2xl font-black text-slate-400 font-arabic-display">لم تبدأ أي مسار علمي بعد</p>
                  <Button asChild className="mt-8 h-16 px-10 rounded-2xl bg-primary text-white text-xl font-bold font-arabic-display">
                    <Link to="/courses">استكشاف المناهج</Link>
                  </Button>
                </div>
              )}
            </div>

            {/* Assessment Preview */}
            <div className="space-y-8">
              <h2 className="text-3xl font-black text-slate-800 font-arabic-display flex items-center gap-4">
                <ClipboardList className="h-8 w-8 text-primary" />
                استحقاقات علمية بانتظارك
              </h2>
              <div className="space-y-4">
                {assignments.slice(0, 3).map((assign: any) => (
                  <Card key={assign.id} className="group border-0 bg-white shadow-lg rounded-[2.5rem] hover:shadow-xl transition-all duration-500">
                    <CardContent className="p-8 flex items-center justify-between">
                      <div className="flex items-center gap-6">
                        <div className="h-14 w-14 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600">
                          <Target className="h-7 w-7" />
                        </div>
                        <div>
                          <h4 className="text-xl font-black text-slate-800 font-arabic-display">{assign.title}</h4>
                          <p className="text-slate-400 text-sm font-bold flex items-center gap-2 mt-1">
                            <Clock className="h-4 w-4" />
                            آخر موعد: {new Date(assign.due_date).toLocaleDateString('ar-SA')}
                          </p>
                        </div>
                      </div>
                      <Button variant="outline" className="h-14 px-8 rounded-2xl border-slate-100 font-bold hover:bg-emerald-50 hover:text-emerald-600 hover:border-emerald-200 transition-all">
                        بدء الإنجاز
                      </Button>
                    </CardContent>
                  </Card>
                ))}
                {assignments.length === 0 && (
                  <div className="p-12 text-center bg-slate-50/50 rounded-[3rem] border border-dashed border-slate-200">
                    <p className="text-slate-400 font-bold">لا يوجد واجبات حالية، استمر في مراجعة دروسك</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Section 2: Sidebar Widgets */}
          <div className="lg:col-span-4 space-y-12">
            {/* Profile Card Refined */}
            <Card className="border-0 bg-white shadow-2xl rounded-[3rem] overflow-hidden relative">
              <div className="h-32 bg-gradient-to-br from-primary to-primary-dark" />
              <div className="px-8 pb-10">
                <div className="relative -mt-16 mb-6 flex justify-center">
                  <div className="h-32 w-32 rounded-[2\rem] border-8 border-white bg-slate-200 overflow-hidden shadow-xl">
                    {user.user_metadata?.avatar_url ? (
                      <img src={user.user_metadata.avatar_url} alt="Profile" className="h-full w-full object-cover" />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center text-slate-400">
                        <Users className="h-12 w-12" />
                      </div>
                    )}
                  </div>
                </div>
                <div className="text-center space-y-4">
                  <h3 className="text-2xl font-black text-slate-800 font-arabic-display">{user.email?.split('@')[0]}</h3>
                  <Badge className="bg-primary/5 text-primary border-0 px-6 py-1.5 rounded-full font-bold">
                    {userRole === 'teacher' ? 'الأستاذ المربي' : 'طالب علم باحث'}
                  </Badge>
                  <div className="pt-6 grid grid-cols-2 gap-4">
                    <div className="p-4 bg-slate-50 rounded-[2rem] space-y-1">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">المستوى</p>
                      <p className="text-lg font-black text-slate-800 font-arabic-display">عالم</p>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-[2rem] space-y-1">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">النقاط</p>
                      <p className="text-lg font-black text-slate-800 font-arabic-display">1,450</p>
                    </div>
                  </div>
                  <Button variant="outline" onClick={() => navigate('/settings')} className="w-full h-14 rounded-2xl border-slate-100 font-arabic mt-4 hover:bg-slate-50">
                    إدارة الملف الشخصي
                  </Button>
                </div>
              </div>
            </Card>

            {/* Achievements Showcase */}
            <Card className="border-0 bg-[#0f172a] text-white shadow-2xl rounded-[3rem] p-10 space-y-8">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-black font-arabic-display">أوسمة الشرف</h3>
                <Award className="h-6 w-6 text-primary-light" />
              </div>
              <div className="space-y-6">
                {[
                  { label: 'المتعبد بالمراجعة', desc: 'حضور 10 دروس متتالية', icon: Star, color: 'text-amber-400' },
                  { label: 'المحرر النجيب', desc: 'إتمام كافة الواجبات في وقتها', icon: Shield, color: 'text-blue-400' },
                  { label: 'سفير المعرفة', desc: 'المشاركة الفعالة في المناقشات', icon: MessageSquare, color: 'text-emerald-400' }
                ].map((badge, i) => (
                  <div key={i} className="flex items-start gap-4 group cursor-pointer">
                    <div className="h-12 w-12 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-all">
                      <badge.icon className={`h-6 w-6 ${badge.color}`} />
                    </div>
                    <div>
                      <h5 className="font-black text-lg font-arabic-display">{badge.label}</h5>
                      <p className="text-slate-400 text-xs font-arabic">{badge.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Button className="w-full h-14 rounded-2xl bg-white/5 hover:bg-white/10 text-white font-bold border-0 shadow-none">
                عرض كافة الأوسمة
              </Button>
            </Card>

            {/* Quick Navigation Panel */}
            <div className="p-10 bg-white shadow-xl rounded-[3rem] space-y-8 border border-slate-50">
              <h3 className="text-2xl font-black text-slate-800 font-arabic-display">روابط سريعة</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'المكتبة', icon: BookOpen, path: '/library' },
                  { label: 'الامتحانات', icon: ClipboardList, path: '/exams' },
                  { label: 'البثور', icon: Video, path: '/live' },
                  { label: 'المناقشات', icon: MessageSquare, path: '/discussions' }
                ].map((link, i) => (
                  <Button key={i} variant="ghost" onClick={() => navigate(link.path)} className="h-20 flex-col gap-2 rounded-2xl hover:bg-primary/5 hover:text-primary transition-all">
                    <link.icon className="h-6 w-6" />
                    <span className="text-xs font-bold font-arabic">{link.label}</span>
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UnifiedEducationalDashboard;
