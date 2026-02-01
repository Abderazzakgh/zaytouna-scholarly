import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Video,
  Radio,
  Play,
  Calendar,
  Clock,
  Edit,
  Trash2,
  Plus,
  Search,
  BookOpen,
  Loader,
  ArrowRight,
  MonitorPlay,
  Sparkles,
  Target
} from "lucide-react";
import { useLiveStreams, useCourses } from "@/hooks/useSupabaseData";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/lib/supabaseClient";
import { useToast } from "@/hooks/use-toast";

const LectureManagement = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const { streams, loading: streamsLoading, refetch: refetchStreams } = useLiveStreams();
  const { courses, loading: coursesLoading } = useCourses();
  const [searchTerm, setSearchTerm] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleDeleteStream = async (id: string) => {
    if (!confirm("هل أنت متأكد من حذف هذا البث؟")) return;
    setIsProcessing(true);
    try {
      const { error } = await supabase.from('live_streams').delete().eq('id', id);
      if (error) throw error;
      toast({ title: "نجاح", description: "تم حذف البث بنجاح" });
      refetchStreams();
    } catch (err) {
      toast({ title: "خطأ", description: "فشل حذف البث", variant: "destructive" });
    } finally {
      setIsProcessing(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "live": return "bg-red-500";
      case "scheduled": return "bg-blue-500";
      case "ended": return "bg-slate-500";
      default: return "bg-slate-400";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "live": return "مباشر الآن";
      case "scheduled": return "مجدولة";
      case "ended": return "منتهية";
      default: return "غير محدد";
    }
  };

  const filteredStreams = (streams || []).filter(s =>
    s.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (streamsLoading || coursesLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8fafc] font-arabic" dir="rtl">
        <div className="text-center space-y-4">
          <Loader className="h-12 w-12 animate-spin text-primary mx-auto" />
          <p className="text-xl font-bold text-slate-600">جاري تهيئة استوديو البث...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] p-8 lg:p-12 font-arabic" dir="rtl">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header Section - Cinematic Studio Look */}
        <div className="relative overflow-hidden rounded-[3rem] bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-primary p-12 lg:p-20 shadow-2xl group transition-all duration-700 hover:shadow-primary/20">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 mix-blend-overlay" />
          <div className="absolute -top-24 -right-24 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] group-hover:bg-primary/30 transition-all duration-700" />
          <div className="absolute -bottom-24 -left-24 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[100px]" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-12 text-right">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-primary-light text-xs font-bold tracking-widest uppercase truncate max-w-full">
                <MonitorPlay className="h-4 w-4" />
                رواق الإنتاج والتعليم الرقمي
              </div>
              <h1 className="text-5xl lg:text-7xl font-black text-white font-arabic-display tracking-tight leading-tight">
                استوديو <span className="text-primary-light">البث</span> المباشر
              </h1>
              <p className="text-blue-100/70 text-lg lg:text-2xl font-arabic max-w-4xl leading-relaxed">
                مساحة العمل المتكاملة لإدارة المحاضرات المباشرة، جدولة الدروس، والتفاعل الحي مع طلاب العلم حول العالم بأعلى معايير الجودة.
              </p>
            </div>

            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-white hover:bg-white/90 text-[#0f172a] font-arabic-display text-xl px-12 py-10 rounded-[2.5rem] shadow-2xl hover:scale-105 transition-all duration-500 group">
                  <Plus className="h-6 w-6 ml-4 group-hover:rotate-90 transition-transform duration-500" />
                  جدولة محاضرة جديدة
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl bg-white/95 backdrop-blur-xl border-0 rounded-[3rem] p-10 shadow-2xl" dir="rtl">
                <DialogHeader className="mb-8">
                  <DialogTitle className="text-4xl font-black text-slate-800 font-arabic-display text-right">جدولة مجلس علم جديد</DialogTitle>
                </DialogHeader>
                <div className="space-y-8 text-right font-arabic">
                  <div className="space-y-3">
                    <Label className="text-slate-500 font-bold mr-2">عنوان المحاضرة</Label>
                    <Input placeholder="مثال: شرح مقدمة ابن آجروم" className="h-16 bg-slate-50 border-0 rounded-2xl text-lg font-arabic" />
                  </div>

                  <div className="space-y-3">
                    <Label className="text-slate-500 font-bold mr-2">المادة الدراسية</Label>
                    <Select>
                      <SelectTrigger className="h-16 bg-slate-50 border-0 rounded-2xl text-lg font-arabic">
                        <SelectValue placeholder="اختر المادة" />
                      </SelectTrigger>
                      <SelectContent className="rounded-2xl border-0 shadow-2xl font-arabic">
                        {courses.map(course => (
                          <SelectItem key={course.id} value={course.id} className="text-right py-3">
                            {course.title}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-3">
                      <Label className="text-slate-500 font-bold mr-2">التاريخ</Label>
                      <Input type="date" className="h-16 bg-slate-50 border-0 rounded-2xl font-arabic" />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-slate-500 font-bold mr-2">وقت البداية</Label>
                      <Input type="time" className="h-16 bg-slate-50 border-0 rounded-2xl font-arabic" />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-slate-500 font-bold mr-2">وقت النهاية</Label>
                      <Input type="time" className="h-16 bg-slate-50 border-0 rounded-2xl font-arabic" />
                    </div>
                  </div>

                  <Button className="w-full h-20 bg-primary hover:bg-primary-dark text-white rounded-[2rem] font-arabic-display text-2xl shadow-xl shadow-primary/20 transition-all duration-500 mt-4">
                    تأكيد جدولة المحاضرة
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Professional Metrics - Majestic Status */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { label: 'البثوث المباشرة', value: streams.filter(s => s.status === 'live').length, icon: Radio, color: 'from-red-500 to-red-600', shadow: 'shadow-red-500/20' },
            { label: 'المحاضرات المجدولة', value: streams.filter(s => s.status === 'scheduled').length, icon: Calendar, color: 'from-blue-500 to-indigo-600', shadow: 'shadow-blue-500/20' },
            { label: 'إجمالي الحلقات', value: streams.length, icon: Video, color: 'from-emerald-500 to-teal-600', shadow: 'shadow-emerald-500/20' }
          ].map((metric, i) => (
            <Card key={i} className="group overflow-hidden border-0 bg-white shadow-xl rounded-[2.5rem] hover:shadow-2xl transition-all duration-700 hover:-translate-y-2">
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

        {/* Command Bar - Search & Focus */}
        <Card className="border-0 bg-white/70 backdrop-blur-xl shadow-2xl rounded-[3rem] p-4 border border-white/50">
          <CardContent className="p-4">
            <div className="relative group">
              <Search className="absolute right-6 top-1/2 -translate-y-1/2 h-6 w-6 text-slate-400 group-focus-within:text-primary transition-colors" />
              <Input
                placeholder="ابحث في سجل المحاضرات والدروس..."
                className="h-16 pr-16 bg-slate-50/50 border-0 rounded-[2rem] text-xl font-arabic placeholder:text-slate-400 focus:bg-white transition-all shadow-inner focus:shadow-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Lectures Repository - Luxury Cards */}
        <div className="space-y-8">
          {filteredStreams.length === 0 ? (
            <div className="p-24 text-center bg-white rounded-[4rem] shadow-xl border border-dashed border-slate-200">
              <Video className="h-20 w-20 text-slate-200 mx-auto mb-6" />
              <p className="text-2xl font-black text-slate-400 font-arabic-display">لم نجد أي محاضرات تطابق هذا البحث</p>
            </div>
          ) : (
            filteredStreams.map((stream: any) => (
              <Card key={stream.id} className="group overflow-hidden border-0 bg-white shadow-xl hover:shadow-2xl transition-all duration-700 rounded-[3rem] hover:-translate-y-3">
                <CardContent className="p-0">
                  <div className="flex flex-col lg:flex-row">
                    <div className="lg:w-96 relative">
                      <div className={`absolute inset-0 bg-gradient-to-br ${stream.status === 'live' ? 'from-red-600 to-red-900' : 'from-slate-800 to-slate-900'} group-hover:scale-110 transition-transform duration-700`} />
                      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-20" />
                      <div className="absolute inset-0 flex items-center justify-center opacity-10 group-hover:opacity-20 transition-opacity">
                        <Video className="h-32 w-32 text-white" />
                      </div>
                      <div className="absolute top-8 right-8">
                        <Badge className={`px-6 py-2 rounded-full text-white font-arabic text-xs shadow-xl border-0 backdrop-blur-md ${getStatusColor(stream.status)}`}>
                          {getStatusText(stream.status)}
                        </Badge>
                      </div>
                      {stream.status === 'live' && (
                        <div className="absolute bottom-6 left-6 flex items-center gap-2 px-4 py-2 bg-black/40 backdrop-blur-md rounded-xl">
                          <div className="h-2 w-2 rounded-full bg-red-500 animate-ping" />
                          <span className="text-white text-xs font-bold font-arabic">450 مشاهد الآن</span>
                        </div>
                      )}
                    </div>

                    <div className="flex-1 p-10 lg:p-14 space-y-8">
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                        <div className="space-y-4">
                          <h2 className="text-3xl lg:text-4xl font-black text-slate-800 font-arabic-display group-hover:text-primary transition-colors leading-tight">
                            {stream.title}
                          </h2>
                          <div className="flex items-center gap-4">
                            <Badge className="bg-primary/5 text-primary border-0 px-4 py-1.5 rounded-xl font-bold">
                              {stream.course_title || 'مادة علمية عامة'}
                            </Badge>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <Button variant="ghost" className="h-14 w-14 rounded-2xl bg-slate-50 text-slate-400 hover:text-primary hover:bg-primary/5 transition-all">
                            <Edit className="h-6 w-6" />
                          </Button>
                          <Button
                            variant="ghost"
                            className="h-14 w-14 rounded-2xl bg-red-50 text-red-400 hover:text-red-600 hover:bg-red-100 transition-all"
                            onClick={() => handleDeleteStream(stream.id)}
                            disabled={isProcessing}
                          >
                            <Trash2 className="h-6 w-6" />
                          </Button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-8 border-y border-slate-50">
                        <div className="flex items-center gap-4 group/item">
                          <div className="h-12 w-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover/item:text-primary transition-colors">
                            <Calendar className="h-6 w-6" />
                          </div>
                          <span className="font-bold text-slate-600 text-lg">
                            {stream.start_time ? new Date(stream.start_time).toLocaleDateString('ar-TN', { day: 'numeric', month: 'long', year: 'numeric' }) : '---'}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 group/item">
                          <div className="h-12 w-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover/item:text-primary transition-colors">
                            <Clock className="h-6 w-6" />
                          </div>
                          <span className="font-bold text-slate-600 text-lg">
                            {stream.start_time ? new Date(stream.start_time).toLocaleTimeString('ar-TN', { hour: '2-digit', minute: '2-digit' }) : '---'}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 group/item">
                          <div className="h-12 w-12 rounded-2xl bg-primary/5 flex items-center justify-center text-primary">
                            <Target className="h-6 w-6" />
                          </div>
                          <span className="font-black text-primary text-lg">تحصيل مباشر</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-end gap-6 pt-4">
                        {stream.status === 'live' ? (
                          <Button className="h-16 px-12 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-black text-xl shadow-xl shadow-red-500/20 transition-all group/btn animate-pulse">
                            انضم للفصل المباشر
                            <Radio className="h-6 w-6 mr-3" />
                          </Button>
                        ) : (
                          <Button className="h-16 px-12 rounded-2xl bg-[#0f172a] hover:bg-black text-white font-black text-xl shadow-xl shadow-slate-900/20 transition-all group/btn">
                            بدء بث الحلقة
                            <Play className="h-6 w-6 mr-3 group-hover:translate-x-[-10px] transition-transform" />
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default LectureManagement;