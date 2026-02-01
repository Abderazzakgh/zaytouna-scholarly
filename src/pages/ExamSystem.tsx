import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  ClipboardList,
  Plus,
  Search,
  Eye,
  Clock,
  Users,
  CheckCircle2,
  AlertCircle,
  BarChart3,
  Award,
  Calendar,
  FileText,
  PieChart,
  TrendingUp,
  Target,
  Sparkles,
  ScrollText,
  ShieldCheck,
  BrainCircuit,
  Scale,
  Trash2
} from "lucide-react";

const ExamSystem = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedSubject, setSelectedSubject] = useState("all");

  // Mock exam data
  const exams = [
    {
      id: 1,
      title: "امتحان منتصف الفصل - البرمجة الكائنية",
      subject: "علوم الحاسوب",
      instructor: "د. أحمد محمد",
      duration: 120,
      totalQuestions: 25,
      totalMarks: 100,
      startDate: "2024-01-20",
      endDate: "2024-01-22",
      status: "active",
      participants: 45,
      completed: 32,
      averageScore: 78.5,
      passRate: 85.7,
      difficulty: "متوسط"
    },
    {
      id: 2,
      title: "اختبار تطبيقي - المعادلات التفاضلية",
      subject: "الرياضيات",
      instructor: "د. سارة علي",
      duration: 90,
      totalQuestions: 15,
      totalMarks: 75,
      startDate: "2024-01-18",
      endDate: "2024-01-19",
      status: "completed",
      participants: 38,
      completed: 38,
      averageScore: 82.3,
      passRate: 92.1,
      difficulty: "صعب"
    },
    {
      id: 3,
      title: "تقييم سريع - قوانين نيوتن",
      subject: "الفيزياء",
      instructor: "د. محمد حسن",
      duration: 45,
      totalQuestions: 10,
      totalMarks: 50,
      startDate: "2024-01-25",
      endDate: "2024-01-25",
      status: "scheduled",
      participants: 0,
      completed: 0,
      averageScore: 0,
      passRate: 0,
      difficulty: "سهل"
    }
  ];

  const examStats = {
    totalExams: 15,
    activeExams: 3,
    completedExams: 12,
    totalParticipants: 1250,
    averagePassRate: 88.5
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-emerald-500";
      case "completed": return "bg-blue-500";
      case "scheduled": return "bg-amber-500";
      default: return "bg-slate-500";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "active": return "جارٍ الآن";
      case "completed": return "مكتمل";
      case "scheduled": return "مجدول";
      default: return "غير محدد";
    }
  };

  const filteredExams = exams.filter(exam => {
    const matchesSearch = exam.title.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#f8fafc] p-8 lg:p-12 font-arabic" dir="rtl">
      <div className="max-w-[1600px] mx-auto space-y-12">
        {/* Header Section - The Cinematic Assessment Hub */}
        <div className="relative overflow-hidden rounded-[4rem] bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-primary p-12 lg:p-20 shadow-2xl group transition-all duration-700 hover:shadow-primary/20">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 mix-blend-overlay" />
          <div className="absolute -top-32 -right-32 w-[700px] h-[700px] bg-primary/20 rounded-full blur-[150px] group-hover:bg-primary/30 transition-all duration-700" />
          <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px]" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-12 text-right">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-primary-light text-sm font-bold tracking-widest uppercase">
                <Target className="h-4 w-4" />
                رواق التقييم والاعتماد الأكاديمي
              </div>
              <h1 className="text-5xl lg:text-8xl font-black text-white font-arabic-display tracking-tight leading-tight">
                ديوان <span className="text-primary-light">الاختبارات</span> والقياس
              </h1>
              <p className="text-blue-100/70 text-xl lg:text-3xl font-arabic max-w-4xl leading-relaxed">
                تصميم وإدارة التقييمات العلمية الممنهجة، تتبع أداء الطلاب بدقة، وتحليل مستويات التحصيل المعرفي بدقة واحترافية زيتونية أصيلة.
              </p>
            </div>

            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-white hover:bg-white/90 text-[#0f172a] font-arabic-display text-2xl px-14 py-12 rounded-[2.5rem] shadow-2xl hover:scale-105 transition-all duration-500 group">
                  <Plus className="h-8 w-8 ml-4 group-hover:rotate-90 transition-transform duration-500" />
                  إعداد تقييم جديد
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl bg-white/95 backdrop-blur-xl border-0 rounded-[3rem] p-12 shadow-2xl overflow-y-auto max-h-[90vh]" dir="rtl">
                <DialogHeader className="mb-10 text-right pb-10 border-b border-slate-100">
                  <DialogTitle className="text-5xl font-black text-slate-800 font-arabic-display">إعداد ميثاق تقييم أكاديمي</DialogTitle>
                </DialogHeader>
                <div className="space-y-12">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-4">
                      <Label className="text-slate-500 font-bold mr-2 text-lg">عنوان المحتوى التقييمي</Label>
                      <Input placeholder="مثال: اختبار أصول الفقه - المرحلة الثالثة" className="h-18 bg-slate-50 border-0 rounded-3xl text-xl font-arabic px-8 shadow-inner" />
                    </div>
                    <div className="space-y-4">
                      <Label className="text-slate-500 font-bold mr-2 text-lg">الرواق العلمي</Label>
                      <Select>
                        <SelectTrigger className="h-18 bg-slate-50 border-0 rounded-3xl text-xl font-arabic px-8 shadow-inner">
                          <SelectValue placeholder="اختر المادة" />
                        </SelectTrigger>
                        <SelectContent className="rounded-[2rem] border-0 shadow-2xl p-4 font-arabic">
                          <SelectItem value="islamic" className="py-4 text-lg">العلوم الشرعية والأصول</SelectItem>
                          <SelectItem value="arabic" className="py-4 text-lg">اللغة العربية وآدابها</SelectItem>
                          <SelectItem value="intellectual" className="py-4 text-lg">العلوم العقلية والمنطق</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="space-y-4">
                      <Label className="text-slate-500 font-bold mr-2 text-lg">الزمن المتاح (دقيقة)</Label>
                      <Input type="number" placeholder="120" className="h-18 bg-slate-50 border-0 rounded-3xl text-xl font-arabic px-8 shadow-inner" />
                    </div>
                    <div className="space-y-4">
                      <Label className="text-slate-500 font-bold mr-2 text-lg">وزن التقييم (درجة)</Label>
                      <Input type="number" placeholder="100" className="h-18 bg-slate-50 border-0 rounded-3xl text-xl font-arabic px-8 shadow-inner" />
                    </div>
                    <div className="space-y-4">
                      <Label className="text-slate-500 font-bold mr-2 text-lg">رتبة الصعوبة</Label>
                      <Select>
                        <SelectTrigger className="h-18 bg-slate-50 border-0 rounded-3xl text-xl font-arabic px-8 shadow-inner">
                          <SelectValue placeholder="اختر الرتبة" />
                        </SelectTrigger>
                        <SelectContent className="rounded-[2rem] border-0 shadow-2xl p-4 font-arabic">
                          <SelectItem value="beginner" className="py-4 text-lg text-emerald-600">تأسيسي رصين</SelectItem>
                          <SelectItem value="intermediate" className="py-4 text-lg text-blue-600">متوسط العمق</SelectItem>
                          <SelectItem value="advanced" className="py-4 text-lg text-purple-600">تخصصي دقيق</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <Button className="w-full h-24 bg-primary hover:bg-primary-dark text-white rounded-[2.5rem] font-arabic-display text-3xl shadow-xl shadow-primary/20 transition-all duration-500 mt-6">
                    اعتماد ونشر الميثاق
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Cinematic Metrics Bar - Imperial Grade */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { label: 'إجمالي التقييمات', value: examStats.totalExams, icon: ClipboardList, color: 'from-blue-500 to-indigo-600', shadow: 'shadow-blue-500/20' },
            { label: 'جلسات نشطة', value: examStats.activeExams, icon: BrainCircuit, color: 'from-emerald-500 to-teal-600', shadow: 'shadow-emerald-500/20' },
            { label: 'مخرجات مكتملة', value: examStats.completedExams, icon: CheckCircle2, color: 'from-purple-500 to-pink-600', shadow: 'shadow-purple-500/20' },
            { label: 'نسبة النجاح العام', value: `${examStats.averagePassRate}%`, icon: Award, color: 'from-amber-500 to-orange-600', shadow: 'shadow-amber-500/20' }
          ].map((metric, i) => (
            <Card key={i} className="group overflow-hidden border-0 bg-white shadow-xl rounded-[3rem] hover:shadow-2xl transition-all duration-700 hover:-translate-y-2">
              <CardContent className="p-10 flex items-center justify-between relative">
                <div className={`absolute top-0 right-0 w-2 h-full bg-gradient-to-b ${metric.color}`} />
                <div className="space-y-4">
                  <p className="text-slate-400 font-bold text-sm lg:text-xs uppercase tracking-widest leading-relaxed">
                    {metric.label}
                  </p>
                  <h4 className="text-5xl font-black text-slate-800 font-arabic-display leading-tight">{metric.value}</h4>
                </div>
                <div className={`h-20 w-20 rounded-[2rem] bg-gradient-to-br ${metric.color} flex items-center justify-center text-white shadow-lg ${metric.shadow} group-hover:scale-110 transition-transform duration-500`}>
                  <metric.icon className="h-10 w-10" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Commands & Filters - Glass Control */}
        <Card className="border-0 bg-white/70 backdrop-blur-xl shadow-2xl rounded-[3rem] p-4 border border-white/50">
          <CardContent className="p-4 flex flex-col lg:flex-row gap-8">
            <div className="flex-1 relative group">
              <Search className="absolute right-6 top-1/2 -translate-y-1/2 h-6 w-6 text-slate-400 group-focus-within:text-primary transition-colors" />
              <Input
                placeholder="البحث في سجل الاختبارات والتقييمات..."
                className="h-18 pr-16 bg-slate-50/50 border-0 rounded-[2rem] text-xl font-arabic placeholder:text-slate-400 focus:bg-white transition-all shadow-inner focus:shadow-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex gap-4">
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger className="h-18 px-10 bg-slate-50/50 border-0 rounded-[2rem] text-xl font-arabic font-bold text-slate-600 outline-none focus:ring-2 ring-primary/20 cursor-pointer appearance-none shadow-inner min-w-[220px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="rounded-2xl border-0 shadow-2xl p-2 font-arabic font-bold">
                  <SelectItem value="all" className="py-3 text-lg">كافة الحالات</SelectItem>
                  <SelectItem value="active" className="py-3 text-lg">التقييمات الجارية</SelectItem>
                  <SelectItem value="completed" className="py-3 text-lg">المؤرشفة والمكتملة</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Exams Showcase - Imperial Scrolls */}
        <div className="space-y-10">
          {filteredExams.map((exam) => (
            <Card key={exam.id} className="group relative overflow-hidden border-0 bg-white shadow-xl hover:shadow-2xl transition-all duration-700 rounded-[3.5rem] hover:-translate-y-4">
              <CardContent className="p-0">
                <div className="flex flex-col lg:flex-row items-stretch">
                  {/* Sidebar indicator */}
                  <div className={`w-4 ${getStatusColor(exam.status)} transition-all duration-700 group-hover:w-6`} />

                  <div className="flex-1 p-12 lg:p-16 space-y-10">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                      <div className="space-y-6">
                        <div className="flex items-center gap-4">
                          <Badge className={`${getStatusColor(exam.status)} text-white font-arabic px-6 py-2 rounded-full shadow-lg border-0 text-sm font-bold`}>
                            {getStatusText(exam.status)}
                          </Badge>
                          <div className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-xl text-slate-400">
                            <BrainCircuit className="h-4 w-4" />
                            <span className="text-sm font-black font-arabic">{exam.difficulty}</span>
                          </div>
                        </div>
                        <h3 className="text-4xl lg:text-5xl font-black font-arabic-display text-slate-800 leading-tight group-hover:text-primary transition-colors">
                          {exam.title}
                        </h3>
                        <div className="flex flex-wrap items-center gap-8 text-slate-500">
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary">
                              <Scale className="h-5 w-5" />
                            </div>
                            <span className="font-arabic font-black text-lg">{exam.subject}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                              <Clock className="h-5 w-5" />
                            </div>
                            <span className="font-arabic font-bold text-lg">{exam.duration} دقيقة</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                              <ScrollText className="h-5 w-5" />
                            </div>
                            <span className="font-arabic font-bold text-lg">{exam.totalQuestions} مسألة علمية</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col lg:items-end gap-8">
                        <div className="flex items-center gap-10 text-center bg-slate-50/50 p-8 rounded-[2.5rem] border border-slate-100 shadow-inner">
                          <div className="space-y-1">
                            <p className="text-4xl font-black text-primary font-arabic-display">{exam.participants}</p>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed">طالب مختبر</p>
                          </div>
                          <div className="w-px h-12 bg-slate-200" />
                          <div className="space-y-1">
                            <p className="text-4xl font-black text-emerald-600 font-arabic-display">{exam.passRate}%</p>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed">نسبة الإجازة</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-4">
                          <Button className="h-18 px-12 rounded-2xl bg-[#0f172a] hover:bg-black text-white font-black text-xl shadow-xl transition-all group/btn">
                            فتح ديوان النتائج
                            <Eye className="h-6 w-6 mr-3 transition-transform" />
                          </Button>
                          <Button variant="outline" className="h-18 w-18 rounded-2xl border-slate-100 hover:border-primary hover:text-primary transition-all">
                            <BarChart3 className="h-6 w-6" />
                          </Button>
                          <Button variant="outline" className="h-18 w-18 rounded-2xl border-slate-100 hover:border-red-500 hover:text-red-500 transition-all">
                            <Trash2 className="h-6 w-6" />
                          </Button>
                        </div>
                      </div>
                    </div>

                    {/* Performance Progress */}
                    {exam.status === 'completed' && (
                      <div className="space-y-3 pt-6 border-t border-slate-50">
                        <div className="flex justify-between items-center text-sm font-black text-slate-400 uppercase tracking-widest">
                          <span>متوسط التحصيل العلمي</span>
                          <span className="text-secondary-foreground">{exam.averageScore}%</span>
                        </div>
                        <div className="h-3 bg-slate-50 rounded-full overflow-hidden">
                          <div className="h-full bg-secondary-foreground rounded-full transition-all duration-1000" style={{ width: `${exam.averageScore}%` }} />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredExams.length === 0 && (
          <div className="p-32 text-center bg-white rounded-[5rem] shadow-xl border border-dashed border-slate-200">
            <ScrollText className="h-24 w-24 text-slate-200 mx-auto mb-8" />
            <p className="text-4xl font-black text-slate-400 font-arabic-display">لم يتم العثور على تقييمات بهذا الاسم</p>
            <Button variant="link" className="text-primary font-bold text-lg mt-6" onClick={() => setSearchTerm("")}>إعادة ضبط معايير البحث</Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExamSystem;