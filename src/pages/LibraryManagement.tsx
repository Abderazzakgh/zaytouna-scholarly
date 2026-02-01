import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  FileText,
  Video,
  Image as ImageIcon,
  Music,
  Download,
  Upload,
  Search,
  Plus,
  Eye,
  Trash2,
  Folder,
  Clock,
  User,
  Calendar,
  Sparkles,
  Library,
  BookOpen,
  ArrowRight,
  Database,
  ShieldCheck,
  Shapes
} from "lucide-react";
import ImageUploader from "@/components/ImageUploader";

const LibraryManagement = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedType, setSelectedType] = useState("all");

  // Mock library data
  const libraryItems = [
    {
      id: 1,
      name: "مقدمة في البرمجة الكائنية",
      type: "video",
      category: "علوم الحاسوب",
      size: "125 MB",
      duration: "45 دقيقة",
      uploadDate: "2024-01-10",
      uploadedBy: "د. أحمد محمد",
      downloads: 89,
      views: 234,
      rating: 4.8,
      thumbnail: "/placeholder.svg",
      description: "شرح مفصل لمفاهيم البرمجة الكائنية وكيفية تطبيقها في المشاريع البرمجية الكبيرة."
    },
    {
      id: 2,
      name: "ملخص الرياضيات المتقدمة",
      type: "document",
      category: "الرياضيات",
      size: "2.3 MB",
      pages: 45,
      uploadDate: "2024-01-08",
      uploadedBy: "د. سارة علي",
      downloads: 156,
      views: 298,
      rating: 4.9,
      thumbnail: "/placeholder.svg",
      description: "ملخص شامل لمنهج الرياضيات المتقدمة يغطي التفاضل والتكامل والجبر الخطي."
    },
    {
      id: 3,
      name: "صور المختبر - تجارب الكيمياء",
      type: "image",
      category: "الكيمياء",
      size: "15.7 MB",
      count: 24,
      uploadDate: "2024-01-05",
      uploadedBy: "د. عمر سالم",
      downloads: 67,
      views: 145,
      rating: 4.6,
      thumbnail: "/placeholder.svg",
      description: "مجموعة صور توضيحية عالية الجودة لتجارب الكيمياء العضوية وغير العضوية."
    },
    {
      id: 4,
      name: "تسجيل صوتي - قراءة القرآن",
      type: "audio",
      category: "العلوم الشرعية",
      size: "45.2 MB",
      duration: "60 دقيقة",
      uploadDate: "2024-01-03",
      uploadedBy: "الشيخ محمد الأزهري",
      downloads: 203,
      views: 445,
      rating: 5.0,
      thumbnail: "/placeholder.svg",
      description: "تسجيل صوتي برواية حفص عن عاصم، ترتيل خاشع ومجود لأجزاء من القرآن الكريم."
    }
  ];

  const categories = [
    { value: "all", label: "كافة الأروقة العلمية" },
    { value: "cs", label: "علوم الحاسوب والتكنولوجيا" },
    { value: "math", label: "الرياضيات التطبيقية" },
    { value: "physics", label: "الفيزياء والكونيات" },
    { value: "chemistry", label: "الكيمياء الحيوية" },
    { value: "islamic", label: "العلوم الشرعية والأصول" }
  ];

  const fileTypes = [
    { value: "all", label: "جميع الوسائط" },
    { value: "video", label: "المحتوى المرئي" },
    { value: "document", label: "المخطوطات والمستندات" },
    { value: "image", label: "الأطالس والصور" },
    { value: "audio", label: "المجالس الصوتية" }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "video": return <Video className="h-8 w-8 text-red-500" />;
      case "document": return <FileText className="h-8 w-8 text-blue-500" />;
      case "image": return <ImageIcon className="h-8 w-8 text-emerald-500" />;
      case "audio": return <Music className="h-8 w-8 text-purple-500" />;
      default: return <FileText className="h-8 w-8" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "video": return "bg-red-500";
      case "document": return "bg-blue-500";
      case "image": return "bg-emerald-500";
      case "audio": return "bg-purple-500";
      default: return "bg-slate-500";
    }
  };

  const filteredItems = libraryItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  const stats = {
    totalFiles: 1450,
    totalSize: "4.2 TB",
    totalDownloads: "12,450",
    totalViews: "85,600"
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] p-8 lg:p-12 font-arabic" dir="rtl">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header Section - The Cinematic Repository */}
        <div className="relative overflow-hidden rounded-[3rem] bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-primary p-12 lg:p-20 shadow-2xl group transition-all duration-700 hover:shadow-primary/20">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-30 mix-blend-overlay" />
          <div className="absolute -top-24 -right-24 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] group-hover:bg-primary/30 transition-all duration-700" />
          <div className="absolute -bottom-24 -left-24 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[100px]" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-12 text-right">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-primary-light text-xs font-bold tracking-widest uppercase mb-2">
                <Database className="h-4 w-4" />
                خزانة المعارف والمخطوطات الرقمية
              </div>
              <h1 className="text-5xl lg:text-7xl font-black text-white font-arabic-display tracking-tight leading-tight">
                مستودع <span className="text-primary-light">الأصول</span> العلمية
              </h1>
              <p className="text-blue-100/70 text-lg lg:text-2xl font-arabic max-w-4xl leading-relaxed">
                إدارة وتنظيم المحتوى المعرفي للأكاديمية، من مخطوطات نادرة، محاضرات مسجلة، وأطالس علمية، لضمان استدامة المعرفة ونشرها.
              </p>
            </div>

            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-white hover:bg-white/90 text-[#0f172a] font-arabic-display text-xl px-12 py-10 rounded-[2.5rem] shadow-2xl hover:scale-105 transition-all duration-500 group">
                  <Upload className="h-6 w-6 ml-4 group-hover:-translate-y-2 transition-transform duration-500" />
                  إيداع أصل جديد
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl bg-white/95 backdrop-blur-xl border-0 rounded-[3rem] p-10 shadow-2xl" dir="rtl">
                <DialogHeader className="mb-8 border-b border-slate-100 pb-8">
                  <DialogTitle className="text-4xl font-black text-slate-800 font-arabic-display text-right">إيداع محتوى في المستودع الرقمي</DialogTitle>
                </DialogHeader>
                <div className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <Label className="text-slate-500 font-bold mr-2">اسم الملف التعليمي</Label>
                      <Input placeholder="أدخل اسماً دقيقاً للأصل العلمي" className="h-16 bg-slate-50 border-0 rounded-2xl text-lg font-arabic" />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-slate-500 font-bold mr-2">تصنيف المادة</Label>
                      <Select>
                        <SelectTrigger className="h-16 bg-slate-50 border-0 rounded-2xl text-lg font-arabic">
                          <SelectValue placeholder="اختر الرواق العلمي" />
                        </SelectTrigger>
                        <SelectContent className="rounded-2xl border-0 shadow-2xl p-2 font-arabic">
                          {categories.map(c => <SelectItem key={c.value} value={c.value} className="py-3">{c.label}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="p-12 border-4 border-dashed border-slate-100 rounded-[3rem] bg-slate-50/50 flex flex-col items-center justify-center space-y-4 hover:border-primary/20 transition-colors cursor-pointer group/upload">
                    <div className="h-24 w-24 rounded-3xl bg-white shadow-xl flex items-center justify-center text-primary group-hover/upload:scale-110 transition-transform duration-500">
                      <Upload className="h-10 w-10" />
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-black text-slate-800 font-arabic-display">اسحب الملفات هنا للإيداع</p>
                      <p className="text-slate-400 font-bold uppercase tracking-widest text-xs mt-2">أقصى حجم للملف: 500 ميجابايت</p>
                    </div>
                  </div>

                  <Button className="w-full h-20 bg-primary hover:bg-primary-dark text-white rounded-[2rem] font-arabic-display text-2xl shadow-xl shadow-primary/20 transition-all duration-500">
                    تأكيد عملية الإيداع الرقمي
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Imperial Statistics - Majestic Status */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { label: 'إجمالي الأصول العلمية', value: stats.totalFiles, icon: Folder, color: 'from-blue-500 to-indigo-600', shadow: 'shadow-blue-500/20', unit: 'مادة' },
            { label: 'الحجم التخزيني', value: stats.totalSize, icon: Database, color: 'from-emerald-500 to-teal-600', shadow: 'shadow-emerald-500/20', unit: '' },
            { label: 'الإفادة والتحميل', value: stats.totalDownloads, icon: Download, color: 'from-purple-500 to-pink-600', shadow: 'shadow-purple-500/20', unit: 'مرة' },
            { label: 'المطالعة الرقمية', value: stats.totalViews, icon: Eye, color: 'from-amber-500 to-orange-600', shadow: 'shadow-amber-500/20', unit: 'مرة' }
          ].map((stat, i) => (
            <Card key={i} className="group overflow-hidden border-0 bg-white shadow-xl rounded-[2.5rem] hover:shadow-2xl transition-all duration-700 hover:-translate-y-2">
              <CardContent className="p-10 flex flex-col items-center text-center space-y-4 relative">
                <div className={`absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r ${stat.color}`} />
                <div className={`h-16 w-16 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white shadow-lg ${stat.shadow} group-hover:scale-110 transition-transform duration-500 mb-2`}>
                  <stat.icon className="h-8 w-8" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-4xl font-black text-slate-800 font-arabic-display">
                    {stat.value}
                    <span className="text-sm font-bold text-slate-400 mr-2">{stat.unit}</span>
                  </h4>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Command Bar - Search & Categorization */}
        <Card className="border-0 bg-white/70 backdrop-blur-xl shadow-2xl rounded-[3rem] p-4 border border-white/50">
          <CardContent className="p-4">
            <div className="flex flex-col lg:flex-row gap-8">
              <div className="flex-1 relative group">
                <Search className="absolute right-6 top-1/2 -translate-y-1/2 h-6 w-6 text-slate-400 group-focus-within:text-primary transition-colors" />
                <Input
                  placeholder="ابحث في بطون المخطوطات والدروس..."
                  className="h-16 pr-16 bg-slate-50/50 border-0 rounded-[2rem] text-xl font-arabic placeholder:text-slate-400 focus:bg-white transition-all shadow-inner focus:shadow-none"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="flex gap-4">
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="h-16 px-10 bg-slate-50/50 border-0 rounded-[2rem] text-lg font-arabic font-bold text-slate-600 outline-none focus:ring-2 ring-primary/20 appearance-none shadow-inner min-w-[240px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-2xl border-0 shadow-2xl p-2 font-arabic">
                    {categories.map(c => <SelectItem key={c.value} value={c.value} className="py-3">{c.label}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Global Asset Grid - High-Fidelity Cards */}
        <div className="grid md:grid-cols-2 gap-10">
          {filteredItems.map((item) => (
            <Card key={item.id} className="group relative overflow-hidden border-0 bg-white shadow-xl hover:shadow-2xl transition-all duration-700 rounded-[3rem] hover:-translate-y-3">
              <CardContent className="p-0">
                <div className="flex flex-col sm:flex-row h-full">
                  {/* Visual Identity Area */}
                  <div className="sm:w-64 relative overflow-hidden">
                    <div className={`absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-950 group-hover:scale-110 transition-transform duration-700`} />
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-20" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-10 group-hover:opacity-30 transition-opacity">
                      {getTypeIcon(item.type)}
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center p-8">
                      <div className="w-full h-full rounded-2xl bg-white shadow-2xl flex items-center justify-center group-hover:rotate-6 transition-transform duration-500">
                        {getTypeIcon(item.type)}
                      </div>
                    </div>
                    <div className="absolute top-6 right-6">
                      <Badge className={`${getTypeColor(item.type)} text-white font-arabic px-4 py-1.5 rounded-full shadow-xl border-0`}>
                        {item.type === "video" ? 'مرئي' : item.type === 'audio' ? 'سمعي' : 'وثيقة'}
                      </Badge>
                    </div>
                  </div>

                  {/* Informational Content Area */}
                  <div className="flex-1 p-10 lg:p-12 space-y-8 flex flex-col justify-between">
                    <div className="space-y-4">
                      <div className="flex items-start justify-between">
                        <h3 className="text-2xl lg:text-3xl font-black text-slate-800 font-arabic-display group-hover:text-primary transition-colors leading-tight line-clamp-2">
                          {item.name}
                        </h3>
                      </div>
                      <p className="text-slate-500 font-arabic text-sm lg:text-base leading-relaxed line-clamp-2">
                        {item.description}
                      </p>
                    </div>

                    {/* Property Grid */}
                    <div className="grid grid-cols-2 gap-4 py-6 border-y border-slate-50">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                          <User className="h-5 w-5" />
                        </div>
                        <span className="text-xs font-bold text-slate-600 truncate max-w-[120px]">{item.uploadedBy}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                          <Calendar className="h-5 w-5" />
                        </div>
                        <span className="text-xs font-bold text-slate-600">{item.uploadDate}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary">
                          <Database className="h-5 w-5" />
                        </div>
                        <span className="text-xs font-black text-primary">{item.size}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
                          <ShieldCheck className="h-5 w-5" />
                        </div>
                        <span className="text-xs font-black text-emerald-600">موثق</span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center justify-between pt-4">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1.5 text-slate-400">
                          <Download className="h-3 w-3" />
                          <span className="text-[10px] font-black">{item.downloads}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-slate-400">
                          <Eye className="h-3 w-3" />
                          <span className="text-[10px] font-black">{item.views}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Button variant="ghost" className="h-14 w-14 rounded-2xl bg-slate-50 text-slate-400 hover:text-primary hover:bg-primary/5 transition-all">
                          <Eye className="h-6 w-6" />
                        </Button>
                        <Button className="h-14 px-8 rounded-2xl bg-[#0f172a] hover:bg-black text-white font-black text-lg shadow-xl transition-all group/btn">
                          تحميل
                          <Download className="h-5 w-5 mr-3 group-hover:translate-y-1 transition-transform" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <div className="p-24 text-center bg-white rounded-[4rem] shadow-xl border border-dashed border-slate-200">
            <Library className="h-24 w-24 text-slate-200 mx-auto mb-6" />
            <p className="text-3xl font-black text-slate-400 font-arabic-display">لم نجد ما تبحث عنه في الخزانة</p>
            <Button variant="link" className="text-primary font-bold mt-4" onClick={() => setSearchTerm("")}>إعادة ضبط البحث</Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default LibraryManagement;