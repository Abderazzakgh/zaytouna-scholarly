import { Smartphone, Video, Library, Shield, Clock, Headphones, Download, Share2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Features = () => {
  const features = [
    {
      icon: Video,
      title: "التعليم الرقمي المتطور",
      description: "منصة تعليمية متقدمة مع محاضرات مسجلة عالية الجودة ومؤتمرات مرئية تفاعلية",
      highlights: ["جودة HD", "تفاعل مباشر", "التسجيل متاح"],
      color: "primary"
    },
    {
      icon: Library,
      title: "المكتبة الرقمية الشاملة",
      description: "مكتبة ضخمة تضم آلاف الكتب والمراجع المحققة والمفهرسة مع محرك بحث متطور",
      highlights: ["50K+ كتاب", "بحث متقدم", "تحميل مجاني"],
      color: "gold"
    },
    {
      icon: Smartphone,
      title: "تطبيق المحمول",
      description: "تطبيق ذكي متوفر على جميع الأجهزة يتيح متابعة الدروس والواجبات في أي مكان",
      highlights: ["متاح للتحميل", "عمل بدون إنترنت", "إشعارات ذكية"],
      color: "primary"
    },
    {
      icon: Shield,
      title: "نظام أمان متقدم",
      description: "حماية كاملة لبيانات الطلاب مع نظام مصادقة ثنائية وتشفير عالي المستوى",
      highlights: ["تشفير آمن", "مصادقة ثنائية", "خصوصية مضمونة"],
      color: "gold"
    },
    {
      icon: Clock,
      title: "جدولة ذكية",
      description: "نظام جدولة متطور ينظم الفصول والامتحانات مع تذكيرات تلقائية",
      highlights: ["تنظيم تلقائي", "تذكيرات ذكية", "تزامن الأجهزة"],
      color: "primary"
    },
    {
      icon: Headphones,
      title: "الدعم الفني 24/7",
      description: "فريق دعم فني متخصص متاح على مدار الساعة لمساعدة الطلاب في أي وقت",
      highlights: ["متاح دائماً", "دعم سريع", "متعدد اللغات"],
      color: "gold"
    },
    {
      icon: Download,
      title: "تحميل المحتوى",
      description: "إمكانية تحميل المحاضرات والمواد للوصول إليها بدون إنترنت",
      highlights: ["تحميل سريع", "جودة عالية", "مساحة محدودة"],
      color: "primary"
    },
    {
      icon: Share2,
      title: "مشاركة المعرفة",
      description: "منصة تفاعلية تتيح للطلاب مشاركة الملاحظات والمناقشات العلمية",
      highlights: ["مناقشات حية", "مشاركة الملفات", "تفاعل جماعي"],
      color: "gold"
    }
  ];

  const technicalFeatures = [
    {
      title: "الذكاء الاصطناعي",
      description: "نظام ذكي لتحليل تقدم الطالب وتقديم توصيات شخصية"
    },
    {
      title: "الواقع المعزز",
      description: "تقنيات حديثة لعرض المحتوى التعليمي بطريقة تفاعلية"
    },
    {
      title: "البلوك تشين",
      description: "حفظ وتوثيق الشهادات والدرجات بتقنية البلوك تشين"
    },
    {
      title: "التحليلات المتقدمة",
      description: "تحليل البيانات لتحسين التجربة التعليمية"
    }
  ];

  return (
    <section id="features" className="py-20 bg-gradient-warm">
      <div className="container mx-auto px-4">
        {/* العنوان */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/20 text-primary px-4 py-2 rounded-full mb-6">
            <Smartphone className="h-4 w-4" />
            <span className="text-sm font-medium">التقنيات المتطورة</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-primary mb-6 font-arabic-display">ميزات تقنية متقدمة</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-arabic leading-relaxed">
            نوظف أحدث التقنيات لتوفير تجربة تعليمية استثنائية تجمع بين الأصالة والحداثة
          </p>
        </div>

        {/* الميزات الرئيسية */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {features.map((feature, index) => (
            <Card key={index} className="group hover:shadow-card transition-all duration-300 bg-card border-border hover:border-primary/30">
              <CardHeader>
                <div className={`mx-auto mb-4 w-16 h-16 ${feature.color === 'primary' ? 'bg-gradient-primary' : 'bg-gradient-secondary'} rounded-full flex items-center justify-center shadow-soft group-hover:shadow-gold transition-all duration-300 group-hover:scale-110`}>
                  <feature.icon className="h-8 w-8 text-primary-foreground" />
                </div>
                
                <CardTitle className="text-lg text-primary text-center group-hover:text-primary-light transition-colors">
                  {feature.title}
                </CardTitle>
              </CardHeader>

              <CardContent>
                <p className="text-sm text-muted-foreground text-center mb-4 leading-relaxed">
                  {feature.description}
                </p>

                <div className="space-y-2">
                  {feature.highlights.map((highlight, idx) => (
                    <Badge key={idx} variant="outline" className="text-xs mr-2 mb-2">
                      {highlight}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* التقنيات المتقدمة */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-primary text-center mb-12">تقنيات المستقبل</h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {technicalFeatures.map((tech, index) => (
              <Card key={index} className="group hover:shadow-card transition-all duration-300 bg-card border-border hover:border-gold/50 p-6 text-center">
                <div className="text-lg font-bold text-primary mb-2 group-hover:text-primary-light transition-colors">
                  {tech.title}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {tech.description}
                </p>
              </Card>
            ))}
          </div>
        </div>

        {/* دعوة للعمل */}
        <Card className="p-8 bg-gradient-primary text-primary-foreground shadow-card">
          <div className="text-center">
            <Smartphone className="h-12 w-12 mx-auto mb-4 opacity-90" />
            <h3 className="text-2xl font-bold mb-4">انضم إلى مستقبل التعليم</h3>
            <p className="text-lg opacity-90 max-w-3xl mx-auto leading-relaxed mb-6">
              استفد من أحدث التقنيات في رحلتك التعليمية واحصل على تجربة تعليمية لا مثيل لها 
              تجمع بين التراث الأصيل والابتكار التقني الحديث.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                تقنية متطورة
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                سهولة الاستخدام
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                أمان عالي
              </Badge>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Features;