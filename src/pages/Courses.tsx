import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  BookOpen,
  Play,
  Clock,
  Star,
  Search,
  ChevronLeft,
  BookA,
  ScrollText,
  Languages,
  MessageSquare,
  Calendar,
  Target,
  Landmark,
  Scale,
  Loader
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useCourses } from "@/hooks/useSupabaseData";

const ISLAMIC_SHARIA_SUBJECTS = [
  { id: 'tafsir', name: 'علم التفسير', icon: BookA, description: 'علوم التفسير وتأويل القرآن الكريم' },
  { id: 'hadith', name: 'علم الحديث', icon: ScrollText, description: 'علوم الحديث وصحيح السنة' },
  { id: 'fiqh', name: 'علم الفقه', icon: Scale, description: 'أحكام الفقه الإسلامي وفقه المذاهب' },
  { id: 'aqida', name: 'علم العقيدة', icon: Landmark, description: 'علم العقيدة وأسس الإيمان' },
  { id: 'arabic', name: 'اللغة العربية', icon: Languages, description: 'النحو والصرف واللغة العربية' },
  { id: 'usul', name: 'أصول الفقه', icon: Target, description: 'أصول التشريع والاجتهاد' },
  { id: 'seerah', name: 'السيرة النبوية', icon: MessageSquare, description: 'سيرة النبي صلى الله عليه وسلم' },
  { id: 'history', name: 'التاريخ الإسلامي', icon: Calendar, description: 'التاريخ الإسلامي والصحابة' }
];

const Courses = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { courses, loading, error } = useCourses();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [sortBy, setSortBy] = useState('rating');

  const filteredSubjects = courses.filter(subject => {
    const matchesSearch = subject.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (subject.description || "").toLowerCase().includes(searchTerm.toLowerCase());

    const matchesSubject = selectedSubject === 'all' ||
      (selectedSubject === 'tafsir' && subject.category === 'Quranic Exegesis') ||
      (selectedSubject === 'hadith' && subject.category === 'Hadith Studies') ||
      (selectedSubject === 'fiqh' && subject.category === 'Islamic Jurisprudence') ||
      (selectedSubject === 'aqida' && subject.category === 'Islamic Theology') ||
      (selectedSubject === 'arabic' && subject.category === 'Arabic Language') ||
      (selectedSubject === 'usul' && subject.category === 'Jurisprudential Principles') ||
      (selectedSubject === 'seerah' && subject.category === 'Prophetic Biography') ||
      (selectedSubject === 'history' && subject.category === 'Islamic History');
    const matchesLevel = selectedLevel === 'all' || subject.level === selectedLevel;

    return matchesSearch && matchesSubject && matchesLevel;
  });

  const sortedSubjects = [...filteredSubjects].sort((a, b) => {
    if (sortBy === 'rating') return (b.price || 0) - (a.price || 0);
    if (sortBy === 'students') return (b.total_lessons || 0) - (a.total_lessons || 0);
    if (sortBy === 'title') return a.title.localeCompare(b.title);
    return 0;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center font-arabic" dir="rtl">
        <div className="text-center space-y-4">
          <Loader className="h-12 w-12 animate-spin text-primary mx-auto" />
          <p className="text-xl font-bold text-slate-600">جاري فتح الخزانة العلمية...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#f8fafc] p-12 flex items-center justify-center font-arabic" dir="rtl">
        <Card className="max-w-xl p-12 text-center border-0 shadow-2xl rounded-[3rem]">
          <p className="text-xl text-red-500 font-bold mb-4">تعذر الوصول للمحتوى</p>
          <p className="text-slate-500 mb-8">{error.message}</p>
          <Button onClick={() => window.location.reload()} className="h-14 px-10 rounded-2xl bg-primary text-white">إعادة المحاولة</Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] p-8 lg:p-12 font-arabic" dir="rtl">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header Section - Grand Repository of Knowledge */}
        <div className="relative overflow-hidden rounded-[3rem] bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-primary p-12 lg:p-20 shadow-2xl group transition-all duration-700 hover:shadow-primary/20">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 mix-blend-overlay" />
          <div className="absolute -top-24 -right-24 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] group-hover:bg-primary/30 transition-all duration-700" />
          <div className="absolute -bottom-24 -left-24 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[100px]" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-12 text-right">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-primary-light text-xs font-bold tracking-widest uppercase mb-2">
                <BookOpen className="h-4 w-4" />
                رواق المتون والشروح المنهجية
              </div>
              <h1 className="text-5xl lg:text-7xl font-black text-white font-arabic-display tracking-tight leading-tight">
                خزانة <span className="text-primary-light">العلوم</span> الشمولية
              </h1>
              <p className="text-blue-100/70 text-lg lg:text-2xl font-arabic max-w-4xl leading-relaxed">
                اكتشف المسارات العلمية الممنهجة، من التأسيس إلى التخصص، عبر برامج تعليمية صممت لتجمع بين الأصالة العلمية والتكنولوجيا الحديثة.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-white hover:bg-white/90 text-[#0f172a] font-arabic-display text-xl px-10 py-8 rounded-[2rem] shadow-2xl hover:scale-105 transition-all duration-500">
                استعراض البرامج
              </Button>
              <Button variant="outline" onClick={() => navigate('/dashboard')} className="border-white/20 text-white hover:bg-white/10 font-arabic-display text-xl px-10 py-8 rounded-[2rem]">
                لوحة المتابعة
              </Button>
            </div>
          </div>
        </div>

        {/* Category Tiles - Glassmorphic Experience */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6 justify-center">
          {ISLAMIC_SHARIA_SUBJECTS.map((subject) => {
            const IconComponent = subject.icon;
            const isActive = selectedSubject === subject.id;
            const courseCount = courses.filter(s => {
              if (subject.id === 'tafsir') return s.category === 'Quranic Exegesis';
              if (subject.id === 'hadith') return s.category === 'Hadith Studies';
              if (subject.id === 'fiqh') return s.category === 'Islamic Jurisprudence';
              if (subject.id === 'aqida') return s.category === 'Islamic Theology';
              if (subject.id === 'arabic') return s.category === 'Arabic Language';
              if (subject.id === 'usul') return s.category === 'Jurisprudential Principles';
              if (subject.id === 'seerah') return s.category === 'Prophetic Biography';
              if (subject.id === 'history') return s.category === 'Islamic History';
              return false;
            }).length;

            return (
              <Card
                key={subject.id}
                className={`group cursor-pointer border-0 shadow-lg rounded-[2rem] transition-all duration-500 overflow-hidden ${isActive ? 'bg-primary text-white scale-110 shadow-primary/20' : 'bg-white hover:bg-slate-50'
                  }`}
                onClick={() => setSelectedSubject(isActive ? 'all' : subject.id)}
              >
                <CardContent className="p-6 text-center space-y-4">
                  <div className={`h-16 w-16 mx-auto rounded-2xl flex items-center justify-center transition-all duration-500 ${isActive ? 'bg-white/20' : 'bg-slate-50 text-primary group-hover:scale-110'
                    }`}>
                    <IconComponent className="h-8 w-8" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-bold font-arabic text-sm lg:text-xs">{subject.name}</h3>
                    <p className={`text-[10px] font-bold uppercase tracking-widest ${isActive ? 'text-white/60' : 'text-slate-400'}`}>
                      {courseCount} مادة
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Search & Filter Command Bar */}
        <Card className="border-0 bg-white/70 backdrop-blur-xl shadow-2xl rounded-[3rem] p-4 border border-white/50">
          <CardContent className="p-4">
            <div className="flex flex-col lg:flex-row gap-8">
              <div className="flex-1 relative group">
                <Search className="absolute right-6 top-1/2 -translate-y-1/2 h-6 w-6 text-slate-400 group-focus-within:text-primary transition-colors" />
                <Input
                  placeholder="ابحث في بطون المعارف والعلوم..."
                  className="h-16 pr-16 bg-slate-50/50 border-0 rounded-[2rem] text-xl font-arabic placeholder:text-slate-400 focus:bg-white transition-all shadow-inner focus:shadow-none"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="flex gap-4">
                <select
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                  className="h-16 px-10 bg-slate-50/50 border-0 rounded-[2rem] text-lg font-arabic text-slate-600 outline-none focus:ring-2 ring-primary/20 cursor-pointer appearance-none shadow-inner"
                >
                  <option value="all">كافة المستويات</option>
                  <option value="beginner">المرحلة التأسيسية</option>
                  <option value="intermediate">المرحلة المتوسطة</option>
                  <option value="advanced">المرحلة التخصصية</option>
                </select>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="h-16 px-10 bg-slate-50/50 border-0 rounded-[2rem] text-lg font-arabic text-slate-600 outline-none focus:ring-2 ring-primary/20 cursor-pointer appearance-none shadow-inner"
                >
                  <option value="rating">ترتيب الحكمة</option>
                  <option value="students">الأوسع انتشاراً</option>
                  <option value="title">الترتيب الأبجدي</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Academic Merits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {sortedSubjects.map((subject) => {
            const subjectCategory = ISLAMIC_SHARIA_SUBJECTS.find(s => {
              if (s.id === 'tafsir' && subject.category === 'Quranic Exegesis') return true;
              if (s.id === 'hadith' && subject.category === 'Hadith Studies') return true;
              if (s.id === 'fiqh' && subject.category === 'Islamic Jurisprudence') return true;
              if (s.id === 'aqida' && subject.category === 'Islamic Theology') return true;
              if (s.id === 'arabic' && subject.category === 'Arabic Language') return true;
              if (s.id === 'usul' && subject.category === 'Jurisprudential Principles') return true;
              if (s.id === 'seerah' && subject.category === 'Prophetic Biography') return true;
              if (s.id === 'history' && subject.category === 'Islamic History') return true;
              return false;
            });
            const IconComponent = subjectCategory?.icon || BookOpen;

            return (
              <Card key={subject.id} className="group relative overflow-hidden border-0 bg-white shadow-xl hover:shadow-2xl transition-all duration-700 rounded-[3rem] hover:-translate-y-4">
                <div className="relative h-64">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-primary group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-20" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-10 group-hover:opacity-20 transition-opacity">
                    <IconComponent className="h-32 w-32 text-white" />
                  </div>
                  <div className="absolute top-8 right-8">
                    <Badge className={`px-4 py-2 rounded-xl text-white font-arabic text-xs shadow-lg border-0 backdrop-blur-md ${subject.level === 'beginner' ? 'bg-emerald-500/80' :
                        subject.level === 'intermediate' ? 'bg-blue-500/80' : 'bg-purple-500/80'
                      }`}>
                      {subject.level === 'beginner' ? 'المنهاج التأسيسي' :
                        subject.level === 'intermediate' ? 'المنهاج المتوسط' : 'المنهاج التخصصي'}
                    </Badge>
                  </div>
                </div>

                <CardContent className="p-10 lg:p-12 space-y-8">
                  <div className="space-y-4">
                    <h2 className="text-3xl font-black text-slate-800 font-arabic-display group-hover:text-primary transition-colors leading-tight">
                      {subject.title}
                    </h2>
                    <p className="text-slate-500 text-lg font-arabic leading-relaxed line-clamp-3">
                      {subject.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between py-6 border-y border-slate-50 gap-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary">
                        <Clock className="h-5 w-5" />
                      </div>
                      <span className="font-bold text-slate-700">{subject.duration_weeks || 0} أسبوع</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
                        <Target className="h-5 w-5" />
                      </div>
                      <span className="font-bold text-slate-700">{subject.total_lessons || 0} درس</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map(i => (
                        <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                      ))}
                      <span className="text-sm font-bold text-slate-300 mr-2">(128)</span>
                    </div>
                    <div className="text-3xl font-black text-primary font-arabic-display">
                      {subject.price === 0 ? 'منحة مجانية' : `${subject.price} د.ت`}
                    </div>
                  </div>

                  <Button className="w-full h-16 rounded-2xl bg-slate-800 hover:bg-slate-900 text-white font-black text-xl shadow-xl transition-all group/btn">
                    التحاق بالبرنامج
                    <Play className="h-6 w-6 mr-3 group-hover:translate-x-[-10px] transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {sortedSubjects.length === 0 && (
          <div className="text-center py-24 bg-white rounded-[3rem] shadow-xl border border-dashed border-slate-200">
            <BookOpen className="h-20 w-20 text-slate-200 mx-auto mb-6" />
            <p className="text-2xl font-black text-slate-400 font-arabic-display">لم نجد ما تبحث عنه في الخزانة</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Courses;