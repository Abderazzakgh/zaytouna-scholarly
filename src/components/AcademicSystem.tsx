import { GraduationCap, BookOpen, Award, Target, ChevronLeft, Clock, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const AcademicSystem = () => {
  const academicLevels = [
    {
      id: 1,
      title: "الشهادة الأهلية",
      subtitle: "تعادل الإجازة الجامعية",
      duration: "5 سنوات",
      description: "برنامج شامل في العلوم الشرعية والعقلية يؤهل الطالب للحصول على شهادة معادلة للإجازة الجامعية",
      subjects: ["علوم القرآن", "الحديث الشريف", "الفقه وأصوله", "العقيدة", "اللغة العربية", "التاريخ الإسلامي"],
      color: "bg-green-100 text-green-800 border-green-200",
      icon: BookOpen
    },
    {
      id: 2,
      title: "شهادة الأهلية العليا",
      subtitle: "تعادل درجة الماجستير",
      duration: "عامان إضافيان",
      description: "تخصص متقدم في أحد فروع العلوم الشرعية أو العقلية مع إعداد بحث تخصصي معمق",
      subjects: ["تخصص دقيق", "منهجية البحث", "التحقيق العلمي", "النقد والتحليل", "الدراسات المقارنة"],
      color: "bg-blue-100 text-blue-800 border-blue-200",
      icon: GraduationCap
    },
    {
      id: 3,
      title: "الشهادة العالمية",
      subtitle: "تعادل درجة الدكتوراه",
      duration: "3 سنوات بحثية",
      description: "بحث أصيل ومبتكر في أحد مجالات العلوم الشرعية أو العقلية تحت إشراف نخبة من العلماء",
      subjects: ["البحث الأصيل", "الإشراف العلمي", "النشر الأكاديمي", "المناقشة العلمية", "الإسهام المعرفي"],
      color: "bg-purple-100 text-purple-800 border-purple-200",
      icon: Award
    }
  ];

  const genderSections = [
    {
      title: "قسم الطلاب",
      description: "فصول مخصصة للطلاب مع بيئة تعليمية مناسبة ومدرسين متخصصين",
      students: "2,500+ طالب",
      teachers: "85 أستاذ",
      facilities: ["مكتبة متخصصة", "قاعات محاضرات", "معامل حاسوب", "قاعة مناقشات"],
      icon: "👨‍🎓"
    },
    {
      title: "قسم الطالبات",
      description: "فصول مخصصة للطالبات مع بيئة تعليمية مناسبة ومدرسات متخصصات",
      students: "1,800+ طالبة",
      teachers: "65 أستاذة",
      facilities: ["مكتبة متخصصة", "قاعات محاضرات", "معامل حاسوب", "قاعة مناقشات"],
      icon: "👩‍🎓"
    }
  ];

  return (
    <section id="academic-system" className="py-20 bg-gradient-warm">
      <div className="container mx-auto px-4">
        {/* العنوان الرئيسي */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/20 text-primary px-4 py-2 rounded-full mb-6">
            <Target className="h-4 w-4" />
            <span className="text-sm font-medium">النظام الأكاديمي</span>
          </div>
          
          <h2 className="text-4xl font-bold text-primary mb-6">مراحل التعليم الزيتوني</h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
            نظام تعليمي متدرج يمتد لعشر سنوات، يؤهل الطالب للحصول على شهادات معتمدة تعادل الدرجات الجامعية
          </p>
        </div>

        {/* المراحل الأكاديمية */}
        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          {academicLevels.map((level, index) => (
            <Card key={level.id} className="group hover:shadow-2xl transition-all duration-500 bg-card border-border hover:border-primary/50 relative overflow-hidden transform hover:-translate-y-2">
              {/* رقم المرحلة */}
              <div className="absolute top-4 left-4 w-10 h-10 bg-gradient-to-br from-primary to-primary-dark rounded-full flex items-center justify-center text-primary-foreground font-bold text-lg shadow-lg">
                {level.id}
              </div>

              {/* زخرفة خلفية */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <CardHeader className="pt-16 relative z-10">
                <div className="flex items-center justify-center mb-4">
                  <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary-dark rounded-full flex items-center justify-center shadow-xl group-hover:shadow-2xl transition-all duration-500 group-hover:scale-110">
                    <level.icon className="h-10 w-10 text-primary-foreground" />
                  </div>
                </div>
                
                <CardTitle className="text-2xl text-primary text-center group-hover:text-primary-light transition-all duration-300">
                  {level.title}
                </CardTitle>
                
                <div className="text-center">
                  <Badge className={`${level.color} mb-4 px-4 py-2 text-sm font-medium shadow-sm`}>
                    {level.subtitle}
                  </Badge>
                  
                  <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mb-4">
                    <Clock className="h-4 w-4" />
                    <span>{level.duration}</span>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="relative z-10">
                <p className="text-muted-foreground text-center mb-6 leading-relaxed">
                  {level.description}
                </p>

                <div className="space-y-3">
                  <h4 className="font-semibold text-primary text-sm mb-3 flex items-center gap-2">
                    <BookOpen className="h-4 w-4" />
                    المواد الأساسية:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {level.subjects.map((subject, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs px-3 py-1 hover:bg-primary/10 transition-colors">
                        {subject}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* أقسام الإناث والذكور */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-primary text-center mb-12">أقسام التعليم</h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            {genderSections.map((section, index) => (
              <Card key={index} className="group hover:shadow-card transition-all duration-300 bg-card border-border hover:border-primary/30">
                <CardHeader>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="text-4xl">{section.icon}</div>
                    <div>
                      <CardTitle className="text-xl text-primary group-hover:text-primary-light transition-colors">
                        {section.title}
                      </CardTitle>
                    </div>
                  </div>
                </CardHeader>

                <CardContent>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {section.description}
                  </p>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="text-center p-3 bg-primary/5 rounded-lg">
                      <div className="flex items-center justify-center gap-2 text-primary mb-1">
                        <Users className="h-4 w-4" />
                        <span className="font-semibold text-sm">الطلاب</span>
                      </div>
                      <div className="text-sm text-muted-foreground">{section.students}</div>
                    </div>
                    
                    <div className="text-center p-3 bg-gold/10 rounded-lg">
                      <div className="flex items-center justify-center gap-2 text-gold mb-1">
                        <GraduationCap className="h-4 w-4" />
                        <span className="font-semibold text-sm">الأساتذة</span>
                      </div>
                      <div className="text-sm text-muted-foreground">{section.teachers}</div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-primary text-sm mb-3">المرافق المتاحة:</h4>
                    <div className="space-y-2">
                      {section.facilities.map((facility, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <ChevronLeft className="h-3 w-3 text-primary" />
                          <span>{facility}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* معلومات إضافية */}
        <Card className="p-8 bg-gradient-primary text-primary-foreground shadow-card">
          <div className="text-center">
            <GraduationCap className="h-12 w-12 mx-auto mb-4 opacity-90" />
            <h3 className="text-2xl font-bold mb-4">شهادات معتمدة ومعترف بها</h3>
            <p className="text-lg opacity-90 max-w-3xl mx-auto leading-relaxed mb-6">
              جميع شهاداتنا معتمدة ومعترف بها من وزارة الشؤون الدينيةومعادلة للدرجات الجامعية المناظرة، 
              مما يتيح لخريجينا فرص التقدم الأكاديمي والمهني في مختلف المجالات.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                معتمد رسمياً
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                معترف دولياً
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                جودة أكاديمية
              </Badge>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default AcademicSystem;