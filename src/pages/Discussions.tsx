import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  MessageSquare,
  Plus,
  Search,
  ThumbsUp,
  MessageCircle,
  Clock,
  Pin,
  Star,
  Users,
  BookOpen,
  ChevronLeft,
  Target
} from "lucide-react";
import { Link } from "react-router-dom";

// دالة مساعدة للألوان - تم نقلها للأعلى لتجنب مشاكل النطاق
const getCategoryColor = (category: string) => {
  const colors: { [key: string]: string } = {
    "علوم القرآن": "bg-blue-50 text-blue-600",
    "علوم الحديث": "bg-emerald-50 text-emerald-600",
    "أصول الفقه": "bg-purple-50 text-purple-600",
    "العلوم العقلية": "bg-amber-50 text-amber-600",
    "اللغة العربية": "bg-pink-50 text-pink-600"
  };
  return colors[category] || "bg-slate-50 text-slate-600";
};

const Discussions = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const discussions = [
    {
      id: 1,
      title: "ما هو الفرق بين النسخ والتخصيص في أصول الفقه؟",
      content: "أرجو توضيح الفرق بين النسخ والتخصيص مع الأمثلة، وكيفية التمييز بينهما في النصوص الشرعية.",
      author: "أحمد محمد",
      category: "أصول الفقه",
      replies: 12,
      likes: 25,
      isPinned: true,
      isAnswered: true,
      lastActivity: "منذ ساعتين",
      tags: ["نسخ", "تخصيص", "قواعد أصولية"]
    },
    {
      id: 2,
      title: "شرح حديث: إنما الأعمال بالنيات",
      content: "هل يمكن شرح هذا الحديث الشريف وبيان فوائده الفقهية؟ خاصة فيما يتعلق بالعبادات والعادات.",
      author: "فاطمة أحمد",
      category: "علوم الحديث",
      replies: 8,
      likes: 18,
      isPinned: false,
      isAnswered: true,
      lastActivity: "منذ 4 ساعات",
      tags: ["حديث", "نية", "فقه"]
    },
    {
      id: 3,
      title: "كيفية التعامل مع الآيات المتشابهات؟",
      content: "ما هي القواعد التي وضعها العلماء للتعامل مع الآيات المتشابهات؟ وهل هناك منهج موحد بين المفسرين؟",
      author: "محمد علي",
      category: "علوم القرآن",
      replies: 15,
      likes: 32,
      isPinned: false,
      isAnswered: false,
      lastActivity: "منذ يوم",
      tags: ["قرآن", "متشابهات", "تفسير"]
    },
    {
      id: 4,
      title: "أسئلة حول المنطق الأرسطي",
      content: "أريد فهم أساسيات المنطق الأرسطي وتطبيقاته في العلوم الإسلامية، ومدى تأثر المتكلمين به.",
      author: "عائشة سالم",
      category: "العلوم العقلية",
      replies: 6,
      likes: 14,
      isPinned: false,
      isAnswered: false,
      lastActivity: "منذ يومين",
      tags: ["منطق", "فلسفة", "أرسطو"]
    }
  ];

  const categories = [
    { name: "علوم القرآن", count: 45, color: "bg-blue-50 text-blue-600" },
    { name: "علوم الحديث", count: 38, color: "bg-emerald-50 text-emerald-600" },
    { name: "أصول الفقه", count: 29, color: "bg-purple-50 text-purple-600" },
    { name: "العلوم العقلية", count: 22, color: "bg-amber-50 text-amber-600" },
    { name: "اللغة العربية", count: 31, color: "bg-pink-50 text-pink-600" }
  ];

  const topContributors = [
    { name: "الشيخ أحمد النجار", posts: 45, helpful: 89 },
    { name: "الدكتور محمد الأزهري", posts: 32, helpful: 76 },
    { name: "أحمد محمد", posts: 28, helpful: 52 },
    { name: "فاطمة أحمد", posts: 19, helpful: 41 }
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] p-8 lg:p-12 font-arabic" dir="rtl">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header Section - Agora of Dialogue */}
        <div className="relative overflow-hidden rounded-[3rem] bg-gradient-to-br from-[#1e293b] via-[#334155] to-primary p-12 lg:p-20 shadow-2xl group transition-all duration-700 hover:shadow-primary/20">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-30 mix-blend-overlay" />
          <div className="absolute -top-24 -right-24 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] group-hover:bg-primary/30 transition-all duration-700" />
          <div className="absolute -bottom-24 -left-24 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[100px]" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-12 text-right">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-primary-light text-xs font-bold tracking-widest uppercase mb-2">
                <MessageSquare className="h-4 w-4" />
                رواق المحاججة والبيان العلمي
              </div>
              <h1 className="text-5xl lg:text-7xl font-black text-white font-arabic-display tracking-tight leading-tight">
                مجلس <span className="text-primary-light">المناظرات</span> العلمية
              </h1>
              <p className="text-blue-100/70 text-lg lg:text-2xl font-arabic max-w-4xl leading-relaxed">
                هنا تلتقي العقول، وتتلاقح الأفكار في أجواء من الأدب العلمي والبحث الرصين، لإثراء الحصيلة المعرفية وتوضيح المشكلات العلمية.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-white hover:bg-white/90 text-[#1e293b] font-arabic-display text-xl px-10 py-8 rounded-[2rem] shadow-2xl hover:scale-105 transition-all duration-500">
                <Plus className="h-6 w-6 ml-3" />
                طرح مسألة جديدة
              </Button>
              <Button variant="outline" asChild className="border-white/20 text-white hover:bg-white/10 font-arabic-display text-xl px-10 py-8 rounded-[2rem]">
                <Link to="/dashboard">
                  <ChevronLeft className="h-6 w-6 ml-3" />
                  رجوع للمنصة
                </Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-12">
          {/* Main Content - Majestic Scrolls of Discourse */}
          <div className="lg:col-span-3 space-y-12">
            <Tabs defaultValue="all" className="w-full space-y-8">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <TabsList className="inline-flex h-16 bg-white shadow-xl p-2 rounded-2xl border border-slate-100">
                  <TabsTrigger value="all" className="rounded-xl px-8 data-[state=active]:bg-primary data-[state=active]:text-white font-arabic font-bold">جميع المسائل</TabsTrigger>
                  <TabsTrigger value="answered" className="rounded-xl px-8 data-[state=active]:bg-emerald-500 data-[state=active]:text-white font-arabic font-bold">المحررة</TabsTrigger>
                  <TabsTrigger value="unanswered" className="rounded-xl px-8 data-[state=active]:bg-amber-500 data-[state=active]:text-white font-arabic font-bold">قيد النظر</TabsTrigger>
                  <TabsTrigger value="pinned" className="rounded-xl px-8 data-[state=active]:bg-blue-500 data-[state=active]:text-white font-arabic font-bold">المثبتات</TabsTrigger>
                </TabsList>

                <div className="relative group w-full md:w-96">
                  <Search className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors h-5 w-5" />
                  <Input
                    placeholder="ابحث في بطون النقاشات..."
                    className="h-16 pr-14 bg-white border-0 rounded-2xl text-lg font-arabic shadow-xl focus:ring-2 focus:ring-primary/20 transition-all"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>

              <TabsContent value="all" className="space-y-6">
                {discussions.map((discussion) => (
                  <Card key={discussion.id} className="group relative overflow-hidden border-0 bg-white shadow-xl rounded-[2.5rem] hover:shadow-2xl transition-all duration-700 hover:-translate-y-2">
                    <CardContent className="p-10 lg:p-12">
                      <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-8">
                        <div className="space-y-4">
                          <div className="flex items-center gap-3">
                            {discussion.isPinned && (
                              <Badge className="bg-blue-50 text-blue-600 border-0 p-2 rounded-lg">
                                <Pin className="h-4 w-4" />
                              </Badge>
                            )}
                            <Badge className={`${getCategoryColor(discussion.category)} border-0 px-6 py-1.5 rounded-full font-bold text-sm`}>
                              {discussion.category}
                            </Badge>
                            {discussion.isAnswered && (
                              <Badge className="bg-emerald-50 text-emerald-600 border-0 px-6 py-1.5 rounded-full font-bold text-sm">
                                تم التحرير والإجابة
                              </Badge>
                            )}
                          </div>
                          <h3 className="text-3xl font-black text-slate-800 font-arabic-display group-hover:text-primary transition-colors leading-tight">
                            {discussion.title}
                          </h3>
                        </div>
                        <div className="flex -space-x-3 space-x-reverse">
                          {[1, 2, 3, 4].map(i => (
                            <div key={i} className="h-12 w-12 rounded-full border-4 border-white bg-slate-100 shadow-sm" />
                          ))}
                        </div>
                      </div>

                      <p className="text-xl text-slate-500 font-arabic leading-relaxed mb-8 max-w-4xl">
                        {discussion.content}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-10">
                        {discussion.tags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="bg-slate-50 text-slate-400 hover:text-primary border-slate-100 px-4 py-1.5 rounded-xl font-arabic text-xs cursor-pointer transition-all">
                            #{tag}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-slate-50 gap-6">
                        <div className="flex items-center gap-8">
                          <div className="flex items-center gap-3 bg-slate-50 px-5 py-2.5 rounded-2xl border border-slate-100">
                            <Avatar className="w-8 h-8 ring-2 ring-white">
                              <AvatarFallback className="bg-primary text-white font-bold text-xs uppercase">
                                {discussion.author.charAt(0)}
                              </AvatarFallback>
                            </Avatar>
                            <span className="font-bold text-slate-700">{discussion.author}</span>
                          </div>
                          <div className="flex items-center gap-2 text-slate-400 font-bold">
                            <Clock className="h-5 w-5" />
                            <span className="text-sm uppercase tracking-widest">{discussion.lastActivity}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" className="h-14 px-6 rounded-2xl text-slate-400 hover:text-primary hover:bg-primary/5 transition-all">
                              <ThumbsUp className="h-6 w-6 ml-2" />
                              <span className="font-black text-lg">{discussion.likes}</span>
                            </Button>
                            <Button variant="ghost" className="h-14 px-6 rounded-2xl text-slate-400 hover:text-primary hover:bg-primary/5 transition-all">
                              <MessageCircle className="h-6 w-6 ml-2" />
                              <span className="font-black text-lg">{discussion.replies}</span>
                            </Button>
                          </div>
                          <Button className="h-14 px-10 bg-slate-800 hover:bg-slate-900 text-white rounded-2xl font-arabic-display text-lg shadow-xl transition-all group/btn">
                            دخول المجلس
                            <ChevronLeft className="h-5 w-5 mr-2 group-hover:-translate-x-2 transition-transform" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar - Sacred Domains */}
          <div className="lg:col-span-1 space-y-12">
            <Card className="border-0 bg-white/70 backdrop-blur-xl shadow-xl rounded-[2.5rem] p-8 space-y-8">
              <div className="space-y-6">
                <div className="flex items-center gap-3 text-slate-800">
                  <BookOpen className="h-6 w-6 text-primary" />
                  <h3 className="text-2xl font-black font-arabic-display">أروقة العلوم</h3>
                </div>
                <div className="space-y-4">
                  {categories.map((category) => (
                    <div key={category.name} className="flex items-center justify-between group cursor-pointer p-4 rounded-2xl hover:bg-primary/5 transition-all">
                      <Badge className={`${category.color} border-0 px-4 py-1.5 rounded-xl font-bold group-hover:scale-105 transition-transform`}>
                        {category.name}
                      </Badge>
                      <span className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-black text-slate-400 group-hover:bg-primary group-hover:text-white transition-all">
                        {category.count}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-3 text-slate-800">
                  <Star className="h-6 w-6 text-amber-500 fill-amber-500" />
                  <h3 className="text-2xl font-black font-arabic-display">رواد البيان</h3>
                </div>
                <div className="space-y-4">
                  {topContributors.map((contributor, index) => (
                    <div key={contributor.name} className="flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-all group">
                      <div className="relative">
                        <div className="h-12 w-12 rounded-full bg-slate-100 flex items-center justify-center font-black text-slate-400 group-hover:bg-primary group-hover:text-white transition-all">
                          {index + 1}
                        </div>
                      </div>
                      <div className="flex-1">
                        <p className="font-bold text-slate-700 font-arabic">{contributor.name}</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{contributor.posts} مشاركة • {contributor.helpful}% تأشير</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-3 text-slate-800">
                  <Users className="h-6 w-6 text-emerald-500" />
                  <h3 className="text-2xl font-black font-arabic-display">موازين المجلس</h3>
                </div>
                <div className="p-6 bg-slate-800 text-white rounded-[2rem] shadow-xl space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-bold text-slate-400">إجمالي المسائل</span>
                    <span className="text-2xl font-black font-arabic-display">1,247</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-bold text-slate-400">نبة التحرير</span>
                    <span className="text-2xl font-black font-arabic-display text-emerald-400">89%</span>
                  </div>
                  <div className="pt-4 border-t border-white/10">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">المجالس النشطة الآن</p>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-lg font-black font-arabic-display">23 مسألة</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Discussions;