import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Brain,
  TrendingUp,
  Users,
  MessageSquare,
  Clock,
  Award,
  Target,
  BarChart3,
  Star,
  Zap,
  Eye,
  Calendar,
  BookOpen,
  CheckCircle2,
  AlertCircle,
  ChevronRight
} from "lucide-react";

const AIAssessment = () => {
  const [selectedPeriod, setSelectedPeriod] = useState("week");
  const [selectedCourse, setSelectedCourse] = useState("all");

  // Mock AI assessment data
  const topStudents = [
    {
      id: 1,
      name: "سارة أحمد",
      avatar: "/placeholder.svg",
      aiScore: 98.5,
      attendanceRate: 95,
      participationScore: 92,
      questionQuality: 89,
      thinkingPatterns: 94,
      course: "الرياضيات المتقدمة",
      trend: "up",
      improvements: ["تحليل نقدي ممتاز", "مشاركة فعالة", "أسئلة عميقة"]
    },
    {
      id: 2,
      name: "محمد علي",
      avatar: "/placeholder.svg",
      aiScore: 96.2,
      attendanceRate: 98,
      participationScore: 88,
      questionQuality: 95,
      thinkingPatterns: 91,
      course: "علوم الحاسوب",
      trend: "up",
      improvements: ["منطق برمجي قوي", "حل مشاكل إبداعي", "تفكير خوارزمي"]
    },
    {
      id: 3,
      name: "فاطمة حسن",
      avatar: "/placeholder.svg",
      aiScore: 94.8,
      attendanceRate: 92,
      participationScore: 96,
      questionQuality: 87,
      thinkingPatterns: 93,
      course: "الفيزياء",
      trend: "stable",
      improvements: ["تجارب عملية متميزة", "فهم عميق للمفاهيم", "ربط نظري-عملي"]
    }
  ];

  const assessmentMetrics = [
    {
      title: "نسبة الحضور",
      description: "معدل الحضور في المحاضرات المباشرة",
      icon: Calendar,
      weight: 25,
      color: "from-blue-500 to-blue-600"
    },
    {
      title: "جودة الأسئلة",
      description: "تحليل ذكي لنوعية وعمق الأسئلة المطروحة",
      icon: MessageSquare,
      weight: 30,
      color: "from-green-500 to-green-600"
    },
    {
      title: "أنماط التفكير",
      description: "تحليل طريقة التفكير والتحليل النقدي",
      icon: Brain,
      weight: 25,
      color: "from-purple-500 to-purple-600"
    },
    {
      title: "المشاركة والتفاعل",
      description: "مستوى التفاعل في المناقشات والأنشطة",
      icon: Users,
      weight: 20,
      color: "from-orange-500 to-orange-600"
    }
  ];

  const weeklyAnalytics = [
    { week: "الأسبوع 1", avgScore: 85, participation: 78, attendance: 92 },
    { week: "الأسبوع 2", avgScore: 88, participation: 82, attendance: 94 },
    { week: "الأسبوع 3", avgScore: 91, participation: 85, attendance: 96 },
    { week: "الأسبوع 4", avgScore: 94, participation: 89, attendance: 98 }
  ];

  const aiInsights = [
    {
      type: "positive",
      title: "تحسن ملحوظ في جودة الأسئلة",
      description: "الطلاب يطرحون أسئلة أكثر عمقاً وتحليلاً هذا الأسبوع",
      students: 15,
      percentage: 23
    },
    {
      type: "warning",
      title: "انخفاض في المشاركة المسائية",
      description: "ملاحظة انخفاض في التفاعل خلال المحاضرات المسائية",
      students: 8,
      percentage: -12
    },
    {
      type: "info",
      title: "أنماط تفكير متنوعة",
      description: "تنوع ملحوظ في أساليب حل المشاكل بين الطلاب",
      students: 22,
      percentage: 18
    }
  ];

  const getScoreColor = (score: number) => {
    if (score >= 95) return "text-emerald-600";
    if (score >= 85) return "text-blue-600";
    if (score >= 75) return "text-amber-600";
    return "text-red-600";
  };

  const getScoreGradient = (score: number) => {
    if (score >= 95) return "from-emerald-500 to-emerald-600";
    if (score >= 85) return "from-blue-500 to-blue-600";
    if (score >= 75) return "from-amber-500 to-amber-600";
    return "from-red-500 to-red-600";
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] p-8 lg:p-12 font-arabic" dir="rtl">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header Section - Sanctum of Cognition */}
        <div className="relative overflow-hidden rounded-[3rem] bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-primary p-12 lg:p-20 shadow-2xl group transition-all duration-700 hover:shadow-primary/20">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 mix-blend-overlay" />
          <div className="absolute -top-24 -right-24 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] group-hover:bg-primary/30 transition-all duration-700" />
          <div className="absolute -bottom-24 -left-24 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[100px]" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-12 text-right">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-primary-light text-xs font-bold tracking-widest uppercase mb-2">
                <Brain className="h-4 w-4" />
                رواق الإدراك والتحليل الذكي
              </div>
              <h1 className="text-5xl lg:text-7xl font-black text-white font-arabic-display tracking-tight leading-tight">
                مختبر <span className="text-primary-light">التقييم</span> الذكي
              </h1>
              <p className="text-blue-100/70 text-lg lg:text-2xl font-arabic max-w-4xl leading-relaxed">
                رصد دقيق لمسارات التعلم، تحليل أنماط التفكير، وتوقع مسارات التميز لطلابنا عبر خوارزميات الذكاء الاصطناعي المتقدمة.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <div className="p-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2rem] space-y-4">
                <div className="flex items-center gap-4">
                  <Select value={selectedCourse} onValueChange={setSelectedCourse}>
                    <SelectTrigger className="w-48 bg-white/10 border-0 text-white rounded-xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">جميع المناهج</SelectItem>
                      <SelectItem value="math">العلوم الشرعية</SelectItem>
                      <SelectItem value="cs">علوم اللغة</SelectItem>
                      <SelectItem value="physics">الفقه المقارن</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                    <SelectTrigger className="w-32 bg-white/10 border-0 text-white rounded-xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="week">أسبوعي</SelectItem>
                      <SelectItem value="month">شهري</SelectItem>
                      <SelectItem value="semester">فصلي</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Insights Cards - High Fidelity Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {aiInsights.map((insight, index) => (
            <Card key={index} className="relative overflow-hidden border-0 bg-white shadow-xl rounded-[2.5rem] hover:-translate-y-2 transition-all duration-500 group">
              <div className={`absolute inset-0 bg-gradient-to-br from-${insight.type === 'positive' ? 'emerald' : insight.type === 'warning' ? 'amber' : 'blue'}-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity`} />
              <CardContent className="p-10 space-y-6">
                <div className="flex items-center justify-between">
                  <div className={`p-5 rounded-3xl ${insight.type === "positive" ? "bg-emerald-50 text-emerald-600" :
                      insight.type === "warning" ? "bg-amber-50 text-amber-600" :
                        "bg-blue-50 text-blue-600"
                    } group-hover:scale-110 transition-transform duration-500`}>
                    {insight.type === "positive" ? <TrendingUp className="h-8 w-8" /> :
                      insight.type === "warning" ? <AlertCircle className="h-8 w-8" /> :
                        <Eye className="h-8 w-8" />}
                  </div>
                  <Badge className={`${insight.percentage > 0 ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"
                    } border-0 px-4 py-1.5 rounded-full font-bold`}>
                    {insight.percentage > 0 ? "+" : ""}{insight.percentage}%
                  </Badge>
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-black text-slate-800 font-arabic-display">{insight.title}</h3>
                  <p className="text-slate-500 font-arabic leading-relaxed">{insight.description}</p>
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-slate-50">
                  <div className="flex -space-x-2 space-x-reverse">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="h-8 w-8 rounded-full border-2 border-white bg-slate-100" />
                    ))}
                  </div>
                  <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">{insight.students} طالب متأثر</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="top-students" className="space-y-12">
          <TabsList className="inline-flex h-20 bg-white/70 backdrop-blur-xl p-2 rounded-[2rem] shadow-xl border border-white/50">
            {[
              { id: 'top-students', label: 'الطلاب المتميزون', icon: Award },
              { id: 'metrics', label: 'معايير الإدراك', icon: Brain },
              { id: 'analytics', label: 'البيانات الكبرى', icon: BarChart3 }
            ].map((tab) => (
              <TabsTrigger
                key={tab.id}
                value={tab.id}
                className="rounded-2xl px-12 data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-500 font-arabic font-bold h-full"
              >
                <tab.icon className="h-5 w-5 ml-2" />
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="top-students" className="space-y-8">
            <div className="grid grid-cols-1 gap-8">
              {topStudents.map((student, index) => (
                <Card key={student.id} className="group relative overflow-hidden border-0 bg-white/70 backdrop-blur-md rounded-[3rem] shadow-xl hover:shadow-2xl transition-all duration-700 hover:-translate-y-2">
                  <CardContent className="p-0">
                    <div className="flex flex-col lg:flex-row items-stretch">
                      <div className={`w-full lg:w-80 bg-gradient-to-br ${getScoreGradient(student.aiScore)} p-12 flex flex-col items-center justify-between text-white relative overflow-hidden`}>
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')] opacity-20" />
                        <div className="relative z-10 flex flex-col items-center gap-8">
                          <div className="relative">
                            <div className="absolute inset-0 bg-white/20 rounded-full blur-xl animate-pulse" />
                            <Avatar className="h-32 w-32 border-4 border-white/30 shadow-2xl relative z-10">
                              <AvatarImage src={student.avatar} />
                              <AvatarFallback className="bg-white/10 text-4xl font-black">{student.name.slice(0, 2)}</AvatarFallback>
                            </Avatar>
                            <div className="absolute -bottom-2 -right-2 bg-white text-primary h-12 w-12 rounded-full flex items-center justify-center font-black text-xl shadow-xl z-20">
                              #{index + 1}
                            </div>
                          </div>
                          <div className="text-center space-y-2">
                            <h3 className="text-3xl font-black font-arabic-display">{student.name}</h3>
                            <Badge className="bg-white/20 backdrop-blur-md text-white border-0 px-6 py-1.5 rounded-full font-arabic">
                              {student.course}
                            </Badge>
                          </div>
                        </div>
                        <div className="relative z-10 w-full pt-8">
                          <div className="flex justify-between items-end mb-2">
                            <span className="text-sm font-bold opacity-80">مؤشر الذكاء</span>
                            <span className="text-3xl font-black">{student.aiScore}%</span>
                          </div>
                          <Progress value={student.aiScore} className="h-2 bg-white/20 appearance-none overflow-hidden rounded-full" />
                        </div>
                      </div>

                      <div className="flex-1 p-12 lg:p-16 space-y-12">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
                          {[
                            { label: 'الحضور الذكي', value: student.attendanceRate, color: 'blue', icon: Calendar },
                            { label: 'تفاعل النخبة', value: student.participationScore, color: 'emerald', icon: Users },
                            { label: 'عمق التساؤل', value: student.questionQuality, color: 'purple', icon: MessageSquare },
                            { label: 'سعة الأفق', value: student.thinkingPatterns, color: 'amber', icon: Brain }
                          ].map((stat, idx) => (
                            <div key={idx} className="space-y-4 group/stat">
                              <div className={`mx-auto h-16 w-16 rounded-2xl bg-${stat.color}-50 flex items-center justify-center text-${stat.color}-600 group-hover/stat:rotate-12 transition-all duration-500 shadow-sm shadow-${stat.color}-500/10`}>
                                <stat.icon className="h-8 w-8" />
                              </div>
                              <div className="space-y-1">
                                <p className={`text-4xl font-black font-arabic-display text-slate-800`}>{stat.value}%</p>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="p-8 bg-slate-50/50 rounded-[2.5rem] border border-slate-100 space-y-6">
                          <div className="flex items-center gap-3">
                            <Star className="h-6 w-6 text-amber-500 fill-amber-500" />
                            <p className="text-xl font-black text-slate-800 font-arabic-display">بصمات التميز الابتكاري</p>
                          </div>
                          <div className="flex flex-wrap gap-4">
                            {student.improvements.map((improvement, idx) => (
                              <div key={idx} className="flex items-center gap-3 px-6 py-3 bg-white rounded-2xl border border-slate-100 shadow-sm text-slate-600 font-arabic font-bold transition-all hover:scale-105 group/badge">
                                <CheckCircle2 className="h-5 w-5 text-emerald-500 transition-transform group-hover/badge:scale-125" />
                                {improvement}
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="flex justify-end pt-4">
                          <Button className="h-16 px-12 bg-white border-2 border-slate-100 hover:border-primary text-slate-400 hover:text-primary rounded-2xl font-arabic font-bold text-lg shadow-xl shadow-slate-200/50 transition-all group">
                            <Target className="h-6 w-6 ml-3 group-hover:rotate-12 transition-transform" />
                            عرض التقرير السلوكي الكامل
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="metrics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {assessmentMetrics.map((metric, index) => (
                <Card key={index} className="border-0 bg-gradient-to-br from-card via-card/95 to-primary/5 shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <div className={`p-3 rounded-lg bg-gradient-to-r ${metric.color} text-white`}>
                        <metric.icon className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="text-lg">{metric.title}</h3>
                        <p className="text-sm text-muted-foreground font-normal">{metric.description}</p>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">وزن المعيار</span>
                        <Badge className="bg-gradient-to-r from-primary to-primary/80 text-white border-0">
                          {metric.weight}%
                        </Badge>
                      </div>
                      <Progress value={metric.weight} className="h-2" />
                      <div className="text-xs text-muted-foreground">
                        يساهم هذا المعيار بنسبة {metric.weight}% في التقييم الإجمالي للطالب
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <Card className="border-0 bg-gradient-to-br from-card via-card/98 to-primary/5 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  تحليلات الأداء الأسبوعية
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {weeklyAnalytics.map((week, index) => (
                    <div key={index} className="border border-border/50 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-semibold">{week.week}</h4>
                        <Badge className={`bg-gradient-to-r ${getScoreGradient(week.avgScore)} text-white border-0`}>
                          {week.avgScore}% متوسط عام
                        </Badge>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-muted-foreground">درجة الذكاء الاصطناعي</span>
                            <span className="text-sm font-medium">{week.avgScore}%</span>
                          </div>
                          <Progress value={week.avgScore} className="h-2" />
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-muted-foreground">المشاركة</span>
                            <span className="text-sm font-medium">{week.participation}%</span>
                          </div>
                          <Progress value={week.participation} className="h-2" />
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-muted-foreground">الحضور</span>
                            <span className="text-sm font-medium">{week.attendance}%</span>
                          </div>
                          <Progress value={week.attendance} className="h-2" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AIAssessment;