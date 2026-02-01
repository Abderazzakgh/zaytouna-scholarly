import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Award,
  Medal,
  Trophy,
  Star,
  Download,
  Share2,
  Calendar,
  Users,
  BookOpen,
  CheckCircle2,
  Crown,
  Target,
  TrendingUp,
  Gift,
  Zap,
  Shield,
  ScrollText,
  Sparkles,
  Search,
  ChevronLeft,
  ArrowRight,
  Flame
} from "lucide-react";

const CertificationSystem = () => {
  const [selectedTab, setSelectedTab] = useState("certificates");

  // Mock certificates data
  const certificates = [
    {
      id: 1,
      title: "إجازة في متن ابن آجروم",
      course: "اللغة العربية وآدابها",
      student: "سارة أحمد",
      instructor: "د. أحمد محمد",
      issueDate: "15 جانفي 2024",
      grade: "امتياز",
      score: 98,
      certificateId: "CERT-ARA-2024-001",
      status: "issued",
      template: "premium",
      skills: ["النحو وصناعة الإعراب", "البلاغة القرآنية"]
    },
    {
      id: 2,
      title: "إجازة في متن الجزرية",
      course: "علوم التجويد والقراءات",
      student: "محمد علي",
      instructor: "الشيخ عبد الله التونسي",
      issueDate: "12 جانفي 2024",
      grade: "امتياز مع مرتبة الشرف",
      score: 100,
      certificateId: "CERT-QUR-2024-002",
      status: "issued",
      template: "gold",
      skills: ["مخارج الحروف", "صفات الحروف", "أحكام التجويد"]
    },
    {
      id: 3,
      title: "إجازة في متن الورقات",
      course: "أصول الفقه",
      student: "فاطمة حسن",
      instructor: "أ.د. المختار الزيتوني",
      issueDate: "10 جانفي 2024",
      grade: "جيد جداً",
      score: 87,
      certificateId: "CERT-FIQ-2024-003",
      status: "pending",
      template: "standard",
      skills: ["أصول التشريع", "قواعد الاستنباط"]
    }
  ];

  // Mock achievements data
  const achievements = [
    {
      id: 1,
      title: "المجتهد الزيتوني",
      description: "إتمام 5 مسارات علمية بتقدير ممتاز",
      icon: Crown,
      color: "from-amber-400 to-amber-600",
      rarity: "رتبة ملكية",
      earnedBy: 12,
      totalStudents: 1250,
      points: 1000
    },
    {
      id: 2,
      title: "فارس المناظرة",
      description: "المشاركة بفاعلية في 50 حلقة نقاشية",
      icon: Users,
      color: "from-blue-500 to-indigo-600",
      rarity: "رتبة الشرف",
      earnedBy: 45,
      totalStudents: 1250,
      points: 450
    },
    {
      id: 3,
      title: "سادن المكتبة",
      description: "مطالعة وتحميل 100 مرجع علمي",
      icon: BookOpen,
      color: "from-emerald-500 to-teal-600",
      rarity: "رتبة العطاء",
      earnedBy: 18,
      totalStudents: 1250,
      points: 600
    }
  ];

  // Mock leaderboard data
  const leaderboard = [
    {
      rank: 1,
      student: "سارة أحمد",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop",
      totalPoints: 2850,
      achievements: 12,
      certificates: 8,
      level: "عالمة متقدمة"
    },
    {
      rank: 2,
      student: "محمد علي",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop",
      totalPoints: 2650,
      achievements: 10,
      certificates: 7,
      level: "باحث متميز"
    },
    {
      rank: 3,
      student: "توجان بن حسين",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop",
      totalPoints: 2400,
      achievements: 9,
      certificates: 6,
      level: "طالب مجتهد"
    }
  ];

  const getTemplateColor = (template: string) => {
    switch (template) {
      case "premium": return "from-[#0f172a] via-[#1e293b] to-primary";
      case "gold": return "from-amber-500 via-amber-600 to-amber-700";
      case "standard": return "from-slate-700 via-slate-800 to-slate-900";
      default: return "from-slate-500 to-slate-600";
    }
  };

  const stats = {
    totalCertificates: 145,
    issuedCertificates: 128,
    totalAchievements: 1540,
    totalPoints: "85.6K"
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] p-8 lg:p-12 font-arabic" dir="rtl">
      <div className="max-w-[1600px] mx-auto space-y-12">
        {/* Header Section - The Cinematic Hall of Honor */}
        <div className="relative overflow-hidden rounded-[4rem] bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-primary p-12 lg:p-20 shadow-2xl group transition-all duration-700 hover:shadow-primary/20">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-30 mix-blend-overlay" />
          <div className="absolute -top-32 -right-32 w-[700px] h-[700px] bg-primary/20 rounded-full blur-[150px] group-hover:bg-primary/30 transition-all duration-700" />
          <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px]" />

          <div className="relative z-10 text-right space-y-8">
            <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-primary-light text-sm font-bold tracking-widest uppercase mb-2">
              <Crown className="h-4 w-4" />
              رواق التكريم والإجازات العلمية
            </div>
            <h1 className="text-5xl lg:text-8xl font-black text-white font-arabic-display tracking-tight leading-tight">
              ديوان <span className="text-primary-light">الفخار</span> والإجازة
            </h1>
            <p className="text-blue-100/70 text-xl lg:text-3xl font-arabic max-w-4xl leading-relaxed">
              هنا تخلد المسيرة العلمية، وتتوج الجهود بالإجازات المعتمدة، ويحتفى بكل من سلك طريقاً في نيل العلم والترقي في مراتب الفضيلة.
            </p>
          </div>
        </div>

        {/* Imperial Metrics Bar - Majestic Status */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { label: 'إجازات صادرة', value: stats.issuedCertificates, icon: Award, color: 'from-amber-500 to-amber-700', shadow: 'shadow-amber-500/20' },
            { label: 'أوسمة الاستحقاق', value: stats.totalCertificates, icon: Medal, color: 'from-blue-500 to-indigo-600', shadow: 'shadow-blue-500/20' },
            { label: 'نقاط الفضيلة', value: stats.totalPoints, icon: Star, color: 'from-emerald-500 to-teal-600', shadow: 'shadow-emerald-500/20' },
            { label: 'المراكز المنجزة', value: stats.totalAchievements, icon: Trophy, color: 'from-purple-500 to-pink-600', shadow: 'shadow-purple-500/20' }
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
                <div className={`h-20 w-20 rounded-3xl bg-gradient-to-br ${metric.color} flex items-center justify-center text-white shadow-lg ${metric.shadow} group-hover:scale-110 transition-transform duration-500`}>
                  <metric.icon className="h-10 w-10" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="certificates" className="space-y-10" onValueChange={setSelectedTab}>
          <div className="flex justify-center">
            <TabsList className="bg-white/50 backdrop-blur-xl p-2 rounded-[2.5rem] shadow-xl border border-white/50 h-auto">
              <TabsTrigger value="certificates" className="rounded-[2rem] px-10 py-5 text-xl font-arabic-display data-[state=active]:bg-primary data-[state=active]:text-white transition-all">الشهادات المصدقة</TabsTrigger>
              <TabsTrigger value="achievements" className="rounded-[2rem] px-10 py-5 text-xl font-arabic-display data-[state=active]:bg-primary data-[state=active]:text-white transition-all">قائمة الأوسمة</TabsTrigger>
              <TabsTrigger value="leaderboard" className="rounded-[2rem] px-10 py-5 text-xl font-arabic-display data-[state=active]:bg-primary data-[state=active]:text-white transition-all">لوحة الشرف</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="certificates" className="space-y-10">
            <div className="grid grid-cols-1 gap-10">
              {certificates.map((cert) => (
                <Card key={cert.id} className="group relative overflow-hidden border-0 bg-white shadow-xl hover:shadow-2xl transition-all duration-700 rounded-[4rem] hover:-translate-y-3">
                  <CardContent className="p-0">
                    <div className="flex flex-col lg:flex-row items-stretch">
                      {/* Visual Credential Area */}
                      <div className={`w-full lg:w-96 bg-gradient-to-br ${getTemplateColor(cert.template)} p-12 flex flex-col items-center justify-between text-white relative overflow-hidden`}>
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')] opacity-30" />
                        <div className="absolute inset-0 flex items-center justify-center -rotate-12 opacity-10">
                          <Award className="h-64 w-64 text-white" />
                        </div>

                        <div className="relative z-10 flex flex-col items-center gap-8">
                          <div className="h-32 w-32 rounded-full bg-white/10 backdrop-blur-2xl border-4 border-white/20 flex items-center justify-center shadow-2xl">
                            <Award className="h-16 w-16" />
                          </div>
                          <div className="text-center">
                            <p className="text-6xl font-black font-arabic-display leading-none">{cert.score}%</p>
                            <p className="text-[12px] font-bold uppercase tracking-[0.3em] opacity-60 mt-1">الرصيد العلمي</p>
                          </div>
                        </div>

                        <Badge className="relative z-10 bg-white/10 backdrop-blur-xl text-white border-2 border-white/20 px-8 py-3 rounded-2xl font-black text-lg">
                          مرتبة {cert.grade}
                        </Badge>
                      </div>

                      {/* Descriptive Data Area */}
                      <div className="flex-1 p-12 lg:p-16 space-y-10">
                        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
                          <div className="space-y-4">
                            <div className="flex items-center gap-3 text-primary font-bold">
                              <Shield className="h-5 w-5" />
                              <span className="text-sm uppercase tracking-widest">{cert.certificateId}</span>
                            </div>
                            <h3 className="text-4xl lg:text-5xl font-black font-arabic-display text-slate-800 leading-tight group-hover:text-primary transition-all">
                              {cert.title}
                            </h3>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {cert.skills.map((skill, idx) => (
                              <Badge key={idx} variant="outline" className="bg-slate-50 border-slate-100 text-slate-600 px-6 py-2 rounded-xl text-sm font-bold">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 py-10 border-y border-slate-50">
                          {[
                            { label: 'صاحب الإجازة', value: cert.student, icon: Users },
                            { label: 'المساق العلمي', value: cert.course, icon: BookOpen },
                            { label: 'المجيز', value: cert.instructor, icon: Crown },
                            { label: 'تاريخ الإبرام', value: cert.issueDate, icon: Calendar }
                          ].map((meta, idx) => (
                            <div key={idx} className="space-y-3">
                              <div className="flex items-center gap-2 text-slate-400">
                                <meta.icon className="h-4 w-4" />
                                <p className="text-[10px] font-bold uppercase tracking-widest">{meta.label}</p>
                              </div>
                              <p className="text-xl font-black text-slate-700 font-arabic-display">{meta.value}</p>
                            </div>
                          ))}
                        </div>

                        <div className="flex items-center justify-between pt-4">
                          <div className="flex items-center gap-2">
                            <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                            <span className="text-emerald-600 font-bold text-sm">تم التوثيق عبر بلوكشين الأكاديمية</span>
                          </div>
                          <div className="flex items-center gap-4">
                            <Button className="h-18 px-12 rounded-2xl bg-primary hover:bg-primary-dark text-white font-black text-xl shadow-xl shadow-primary/20 transition-all flex items-center gap-3 group/btn">
                              <Download className="h-6 w-6 group-hover:translate-y-1 transition-transform" />
                              استخراج الوثيقة
                            </Button>
                            <Button variant="ghost" className="h-18 w-18 rounded-2xl bg-slate-50 text-slate-400 hover:text-primary transition-all">
                              <Share2 className="h-7 w-7" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="achievements" className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {achievements.map((achievement) => (
                <Card key={achievement.id} className="group relative overflow-hidden border-0 bg-white shadow-xl hover:shadow-2xl transition-all duration-700 rounded-[3rem] hover:-translate-y-4">
                  <CardContent className="p-12 text-center space-y-8">
                    <div className={`h-24 w-24 mx-auto rounded-[2rem] bg-gradient-to-br ${achievement.color} flex items-center justify-center text-white shadow-2xl group-hover:scale-110 transition-transform duration-500`}>
                      <achievement.icon className="h-12 w-12" />
                    </div>

                    <div className="space-y-4">
                      <h3 className="text-3xl font-black font-arabic-display text-slate-800">{achievement.title}</h3>
                      <p className="text-slate-500 font-arabic text-lg leading-relaxed">{achievement.description}</p>
                    </div>

                    <div className="space-y-6 pt-6 border-t border-slate-50">
                      <Badge className="bg-slate-50 text-slate-400 border-0 px-6 py-2 rounded-full font-bold uppercase tracking-widest text-[10px]">
                        {achievement.rarity}
                      </Badge>

                      <div className="flex justify-between items-center px-4">
                        <div className="text-right">
                          <p className="text-2xl font-black text-primary font-arabic-display leading-none">{achievement.points}</p>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">نقطة جودة</p>
                        </div>
                        <div className="text-left">
                          <p className="text-2xl font-black text-slate-800 font-arabic-display leading-none">{achievement.earnedBy}</p>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">طالب نالها</p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="h-2.5 bg-slate-50 rounded-full overflow-hidden">
                          <div className={`h-full bg-gradient-to-r ${achievement.color} rounded-full`} style={{ width: `${(achievement.earnedBy / achievement.totalStudents) * 100}%` }} />
                        </div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase text-center tracking-widest">
                          حازها {((achievement.earnedBy / achievement.totalStudents) * 100).toFixed(1)}% من مجموع الطلاب
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="leaderboard" className="space-y-10">
            <div className="grid grid-cols-1 gap-6">
              {leaderboard.map((student) => (
                <Card key={student.rank} className={`group relative overflow-hidden border-0 bg-white shadow-xl hover:shadow-2xl transition-all duration-700 rounded-[3rem] ${student.rank === 1 ? 'border-r-[12px] border-amber-500' : ''}`}>
                  <CardContent className="p-8 lg:p-12">
                    <div className="flex flex-col md:flex-row items-center gap-10">
                      <div className="relative">
                        <div className={`h-16 w-16 lg:h-20 lg:w-20 rounded-2xl flex items-center justify-center text-3xl font-black font-arabic-display shadow-2xl ${student.rank === 1 ? 'bg-amber-500 text-white' : student.rank === 2 ? 'bg-slate-300 text-slate-800' : 'bg-amber-100 text-amber-700'}`}>
                          #{student.rank}
                        </div>
                        {student.rank === 1 && <Crown className="absolute -top-6 -right-6 h-12 w-12 text-amber-400 rotate-12 drop-shadow-lg" />}
                      </div>

                      <div className="h-24 w-24 lg:h-32 lg:w-32 rounded-full border-[6px] border-white shadow-2xl overflow-hidden relative z-10">
                        <img src={student.avatar} alt={student.student} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" />
                      </div>

                      <div className="flex-1 space-y-4 text-center md:text-right">
                        <div className="space-y-1">
                          <h3 className="text-3xl lg:text-4xl font-black font-arabic-display text-slate-800 group-hover:text-primary transition-colors">{student.student}</h3>
                          <Badge className="bg-primary/5 text-primary border-0 px-6 py-1.5 rounded-full font-bold text-sm">{student.level}</Badge>
                        </div>

                        <div className="flex flex-wrap items-center justify-center md:justify-start gap-12 pt-4">
                          <div className="space-y-1 text-center">
                            <p className="text-3xl font-black text-slate-800 font-arabic-display leading-none">{student.totalPoints.toLocaleString()}</p>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">نقطة</p>
                          </div>
                          <div className="h-10 w-px bg-slate-100 hidden sm:block" />
                          <div className="space-y-1 text-center">
                            <p className="text-3xl font-black text-purple-600 font-arabic-display leading-none">{student.achievements}</p>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">وسام</p>
                          </div>
                          <div className="h-10 w-px bg-slate-100 hidden sm:block" />
                          <div className="space-y-1 text-center">
                            <p className="text-3xl font-black text-blue-600 font-arabic-display leading-none">{student.certificates}</p>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">إجازة</p>
                          </div>
                        </div>
                      </div>

                      <Button variant="outline" className="h-16 px-10 rounded-2xl border-slate-100 hover:border-primary hover:text-primary transition-all font-bold text-lg">
                        عرض السجل الكامل
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default CertificationSystem;