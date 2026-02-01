import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  BookOpen, 
  FileText, 
  Video, 
  Music, 
  Image as ImageIcon,
  Download,
  Eye,
  Clock,
  User,
  Star,
  Filter,
  Grid,
  List,
  BookMarked,
  GraduationCap,
  Globe,
  Award,
  Calendar
} from "lucide-react";

const AcademicLibrary = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedType, setSelectedType] = useState("all");

  // Academic Library Data
  const libraryResources = [
    {
      id: 1,
      title: "الموسوعة الفقهية الموسعة",
      author: "الدكتور محمد بن صالح العثيمين",
      type: "book",
      category: "الفقه والأصول",
      year: "2019",
      pages: 1250,
      language: "العربية",
      rating: 4.9,
      downloads: 2450,
      views: 8900,
      description: "موسوعة شاملة في الفقه الإسلامي تغطي المذاهب الأربعة والأحكام العملية",
      cover: "https://placehold.co/300x400?text=الفقه+الموسع",
      tags: ["فقه", "أصول", "أحكام", "مذاهب"]
    },
    {
      id: 2,
      title: "مختصر العلوم العقلية",
      author: "الإمام الغزالي",
      type: "manuscript",
      category: "العلوم العقلية",
      year: "القرن الخامس هجرية",
      pages: 320,
      language: "العربية",
      rating: 4.8,
      downloads: 1800,
      views: 5600,
      description: "مختصر مميز في المنطق والفلسفة الإسلامية من مؤلفات الإمام الغزالي",
      cover: "https://placehold.co/300x400?text=الغزالي",
      tags: ["منطق", "فلسفة", "غزالي", "تراث"]
    },
    {
      id: 3,
      title: "شرح صحيح البخاري",
      author: "الإمام ابن حجر العسقلاني",
      type: "lecture",
      category: "الحديث الشريف",
      year: "2023",
      duration: "45 ساعة",
      language: "العربية",
      rating: 4.7,
      downloads: 3200,
      views: 12500,
      description: "سلسلة محاضرات مفصلة في شرح صحيح البخاري مع تحقيقات علمية",
      cover: "https://placehold.co/300x400?text=شرح+البخاري",
      tags: ["حديث", "شرح", "بخاري", "محاضرات"]
    },
    {
      id: 4,
      title: "الأطلس التاريخي الإسلامي",
      author: "مركز البحوث التاريخية",
      type: "atlas",
      category: "التاريخ الإسلامي",
      year: "2022",
      pages: 180,
      language: "العربية والإنجليزية",
      rating: 4.6,
      downloads: 950,
      views: 3200,
      description: "أطلس ملون يوضح التوسع الإسلامي وتطور الحضارة عبر القرون",
      cover: "https://placehold.co/300x400?text=الأطلس+الإسلامي",
      tags: ["تاريخ", "أطلس", "خريطة", "حضارة"]
    },
    {
      id: 5,
      title: "المختصر في علوم القرآن",
      author: "الشيخ محمد متولي الشعراوي",
      type: "audio",
      category: "علوم القرآن",
      year: "2021",
      duration: "18 ساعة",
      language: "العربية",
      rating: 4.5,
      downloads: 2100,
      views: 7800,
      description: "دروس صوتية شاملة في علوم القرآن الكريم من مؤلفات الشيخ الشعراوي",
      cover: "https://placehold.co/300x400?text=علوم+القرآن",
      tags: ["قرآن", "علوم", "دروس", "صوتي"]
    },
    {
      id: 6,
      title: "معجم المصطلحات الإسلامية",
      author: "د. يوسف القرضاوي",
      type: "reference",
      category: "المعاجم والمراجع",
      year: "2020",
      pages: 850,
      language: "العربية",
      rating: 4.8,
      downloads: 1650,
      views: 4200,
      description: "معجم متكامل للمصطلحات والعبارات الإسلامية باللغة العربية",
      cover: "https://placehold.co/300x400?text=المعجم+الإسلامي",
      tags: ["معجم", "مراجع", "مصطلحات", "لغة"]
    }
  ];

  const categories = [
    { value: "all", label: "جميع الأقسام" },
    { value: "fiqh", label: "الفقه والأصول" },
    { value: "hadith", label: "الحديث الشريف" },
    { value: "quran", label: "علوم القرآن" },
    { value: "history", label: "التاريخ الإسلامي" },
    { value: "intellectual", label: "العلوم العقلية" },
    { value: "reference", label: "المعاجم والمراجع" },
    { value: "biography", label: "السيرة والتراجم" }
  ];

  const types = [
    { value: "all", label: "جميع الأنواع" },
    { value: "book", label: "كتب مطبوعة" },
    { value: "manuscript", label: "مخطوطات نادرة" },
    { value: "lecture", label: "محاضرات مسجلة" },
    { value: "audio", label: "محتوى صوتي" },
    { value: "atlas", label: "أطالس وخرائط" },
    { value: "reference", label: "مراجع ومعاجم" }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "book": return <BookOpen className="h-5 w-5" />;
      case "manuscript": return <BookMarked className="h-5 w-5" />;
      case "lecture": return <Video className="h-5 w-5" />;
      case "audio": return <Music className="h-5 w-5" />;
      case "atlas": return <Globe className="h-5 w-5" />;
      case "reference": return <FileText className="h-5 w-5" />;
      default: return <FileText className="h-5 w-5" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "book": return "bg-blue-100 text-blue-800";
      case "manuscript": return "bg-amber-100 text-amber-800";
      case "lecture": return "bg-red-100 text-red-800";
      case "audio": return "bg-purple-100 text-purple-800";
      case "atlas": return "bg-green-100 text-green-800";
      case "reference": return "bg-slate-100 text-slate-800";
      default: return "bg-slate-100 text-slate-800";
    }
  };

  const filteredResources = libraryResources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      resource.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      resource.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === "all" || resource.category.includes(selectedCategory);
    const matchesType = selectedType === "all" || resource.type === selectedType;
    
    return matchesSearch && matchesCategory && matchesType;
  });

  return (
    <section id="academic-library" className="py-20 bg-gradient-to-br from-slate-50 to-emerald-50">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-primary-dark text-white px-6 py-3 rounded-full mb-8 shadow-lg">
            <GraduationCap className="h-5 w-5" />
            <span className="text-sm font-bold tracking-widest uppercase">مكتبة مشيخة التعليم الزيتوني</span>
          </div>
          
          <h2 className="text-4xl lg:text-6xl font-bold text-slate-800 mb-6 font-arabic-display">
            خزانة <span className="text-primary">المعرفة</span> الإسلامية
          </h2>
          
          <p className="text-xl text-slate-600 max-w-3xl mx-auto font-arabic leading-relaxed">
            مجموعة مختارة من الكتب والمخطوطات والمحاضرات
          </p>
        </div>

        {/* Search and Filters */}
        <Card className="mb-12 p-6 bg-white/70 backdrop-blur-sm border-0 shadow-xl rounded-3xl">
          <div className="flex flex-col lg:flex-row gap-6 items-center">
            {/* Search Bar */}
            <div className="relative flex-1 w-full">
              <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5" />
              <Input
                placeholder="ابحث في المكتبة الأكاديمية..."
                className="pr-12 py-6 text-lg bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-primary focus:ring-2 focus:ring-primary/20 font-arabic"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Category Filter */}
            <div className="w-full lg:w-48">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full py-3 px-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-primary focus:ring-2 focus:ring-primary/20 font-arabic"
              >
                {categories.map(cat => (
                  <option key={cat.value} value={cat.value}>{cat.label}</option>
                ))}
              </select>
            </div>

            {/* Type Filter */}
            <div className="w-full lg:w-48">
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full py-3 px-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-primary focus:ring-2 focus:ring-primary/20 font-arabic"
              >
                {types.map(type => (
                  <option key={type.value} value={type.value}>{type.label}</option>
                ))}
              </select>
            </div>

            {/* View Toggle */}
            <div className="flex gap-2">
              <Button
                variant={viewMode === "grid" ? "default" : "outline"}
                size="icon"
                className="rounded-xl"
                onClick={() => setViewMode("grid")}
              >
                <Grid className="h-5 w-5" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "outline"}
                size="icon"
                className="rounded-xl"
                onClick={() => setViewMode("list")}
              >
                <List className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </Card>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <Card className="p-6 text-center bg-white/70 backdrop-blur-sm border-0 shadow-lg rounded-2xl hover:shadow-xl transition-shadow">
            <div className="text-3xl font-bold text-primary mb-2">2,500+</div>
            <div className="text-sm text-slate-600">كتاب ومخطوطة</div>
          </Card>
          <Card className="p-6 text-center bg-white/70 backdrop-blur-sm border-0 shadow-lg rounded-2xl hover:shadow-xl transition-shadow">
            <div className="text-3xl font-bold text-primary mb-2">500+</div>
            <div className="text-sm text-slate-600">محاضرة مسجلة</div>
          </Card>
          <Card className="p-6 text-center bg-white/70 backdrop-blur-sm border-0 shadow-lg rounded-2xl hover:shadow-xl transition-shadow">
            <div className="text-3xl font-bold text-primary mb-2">150+</div>
            <div className="text-sm text-slate-600">أطلس وتخطيط</div>
          </Card>
          <Card className="p-6 text-center bg-white/70 backdrop-blur-sm border-0 shadow-lg rounded-2xl hover:shadow-xl transition-shadow">
            <div className="text-3xl font-bold text-primary mb-2">50+</div>
            <div className="text-sm text-slate-600">معجم ومرجع</div>
          </Card>
        </div>

        {/* Resources Display */}
        {viewMode === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredResources.map((resource) => (
              <Card key={resource.id} className="group bg-white/80 backdrop-blur-sm border-0 shadow-xl rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                <div className="relative">
                  <img
                    src={resource.cover}
                    alt={resource.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className={`${getTypeColor(resource.type)} px-3 py-1`}>
                      {getTypeIcon(resource.type)}
                      <span className="mr-2">{resource.type === "book" ? "كتاب" : resource.type === "manuscript" ? "مخطوطة" : resource.type === "lecture" ? "محاضرة" : resource.type === "audio" ? "صوتي" : resource.type === "atlas" ? "أطلس" : "مرجع"}</span>
                    </Badge>
                  </div>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg">
                    <Star className="h-5 w-5 text-yellow-500 fill-current" />
                    <span className="text-xs font-bold">{resource.rating}</span>
                  </div>
                </div>
                
                <CardHeader className="pb-3">
                  <CardTitle className="text-xl text-slate-800 group-hover:text-primary transition-colors font-arabic-display line-clamp-2">
                    {resource.title}
                  </CardTitle>
                  <p className="text-sm text-slate-600 font-arabic">{resource.author}</p>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <p className="text-slate-700 text-sm font-arabic line-clamp-3">
                    {resource.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {resource.tags.map((tag, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between text-sm text-slate-500 pt-3 border-t border-slate-100">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <Eye className="h-4 w-4" />
                        <span>{resource.views.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Download className="h-4 w-4" />
                        <span>{resource.downloads.toLocaleString()}</span>
                      </div>
                    </div>
                    <Button size="sm" className="rounded-xl bg-primary hover:bg-primary-dark text-white px-6">
                      <BookOpen className="h-4 w-4 ml-2" />
                      الوصول
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="space-y-6">
            {filteredResources.map((resource) => (
              <Card key={resource.id} className="bg-white/80 backdrop-blur-sm border-0 shadow-lg rounded-2xl p-6 hover:shadow-xl transition-all duration-300">
                <div className="flex flex-col lg:flex-row gap-6">
                  <div className="lg:w-32 flex-shrink-0">
                    <img
                      src={resource.cover}
                      alt={resource.title}
                      className="w-full h-32 object-cover rounded-xl"
                    />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-3">
                      <div>
                        <CardTitle className="text-2xl text-slate-800 mb-2 font-arabic-display">
                          {resource.title}
                        </CardTitle>
                        <p className="text-lg text-slate-600 font-arabic">{resource.author}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={`${getTypeColor(resource.type)} px-3 py-1`}>
                          {getTypeIcon(resource.type)}
                          <span className="mr-2">{resource.type === "book" ? "كتاب" : resource.type === "manuscript" ? "مخطوطة" : resource.type === "lecture" ? "محاضرة" : resource.type === "audio" ? "صوتي" : resource.type === "atlas" ? "أطلس" : "مرجع"}</span>
                        </Badge>
                        <div className="flex items-center bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-sm">
                          <Star className="h-5 w-5 text-yellow-500 fill-current" />
                          <span className="text-sm font-bold mr-1">{resource.rating}</span>
                        </div>
                      </div>
                    </div>
                    
                    <p className="text-slate-700 mb-4 font-arabic leading-relaxed">
                      {resource.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {resource.tags.map((tag, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div className="flex items-center gap-6 text-sm text-slate-500">
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          <span>{resource.year}</span>
                        </div>
                        {resource.pages && (
                          <div className="flex items-center gap-1">
                            <FileText className="h-4 w-4" />
                            <span>{resource.pages} صفحة</span>
                          </div>
                        )}
                        {resource.duration && (
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            <span>{resource.duration}</span>
                          </div>
                        )}
                        <div className="flex items-center gap-1">
                          <Eye className="h-4 w-4" />
                          <span>{resource.views.toLocaleString()}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Download className="h-4 w-4" />
                          <span>{resource.downloads.toLocaleString()}</span>
                        </div>
                      </div>
                      <Button className="rounded-xl bg-primary hover:bg-primary-dark text-white px-8">
                        <BookOpen className="h-4 w-4 ml-2" />
                        الوصول إلى المحتوى
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Call to Action */}
        {filteredResources.length === 0 && (
          <Card className="text-center p-12 bg-white/70 backdrop-blur-sm border-0 shadow-xl rounded-3xl">
            <BookOpen className="h-16 w-16 mx-auto mb-6 text-slate-300" />
            <h3 className="text-2xl font-bold text-slate-700 mb-4">لا توجد نتائج مطابقة</h3>
            <p className="text-slate-600 mb-6">جرب تعديل معايير البحث أو تصفح الأقسام المختلفة</p>
            <Button 
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("all");
                setSelectedType("all");
              }}
              className="rounded-xl bg-primary hover:bg-primary-dark text-white px-8"
            >
              إعادة تعيين البحث
            </Button>
          </Card>
        )}

        {/* Footer Section */}
        <Card className="mt-16 p-8 bg-gradient-to-r from-primary to-primary-dark text-white shadow-2xl rounded-3xl">
          <div className="text-center">
            <GraduationCap className="h-12 w-12 mx-auto mb-6 opacity-90" />
            <h3 className="text-3xl font-bold mb-4">الانضمام إلى مجتمع المعرفة</h3>
            <p className="text-lg opacity-90 max-w-3xl mx-auto leading-relaxed mb-8">
              سجّل الآن للحصول على وصول كامل إلى مكتبتنا الأكاديمية وجميع الموارد التعليمية
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg" className="rounded-xl px-8 py-6 text-lg">
                <User className="h-5 w-5 ml-2" />
                إنشاء حساب جديد
              </Button>
              <Button variant="outline" size="lg" className="rounded-xl px-8 py-6 text-lg border-white text-white hover:bg-white hover:text-primary">
                <Award className="h-5 w-5 ml-2" />
                معرفة المزيد
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default AcademicLibrary;