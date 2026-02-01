import { TrendingUp, Users, BookOpen, Award, Globe, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Statistics = () => {
  const stats = [
    {
      icon: Users,
      number: "4,300+",
      label: "طالب وطالبة",
      subtitle: "مسجلين حالياً",
      color: "text-primary",
      bgColor: "bg-primary/10"
    },
    {
      icon: BookOpen,
      number: "25+",
      label: "مادة دراسية",
      subtitle: "في مختلف التخصصات",
      color: "text-gold",
      bgColor: "bg-gold/10"
    },
    {
      icon: Award,
      number: "150+",
      label: "مدرس ومدرسة",
      subtitle: "من خيرة المتخصصين",
      color: "text-primary",
      bgColor: "bg-primary/10"
    },
    {
      icon: Globe,
      number: "35+",
      label: "دولة",
      subtitle: "يأتي منها طلابنا",
      color: "text-gold",
      bgColor: "bg-gold/10"
    },
    {
      icon: TrendingUp,
      number: "95%",
      label: "معدل النجاح",
      subtitle: "في الامتحانات النهائية",
      color: "text-primary",
      bgColor: "bg-primary/10"
    },
    {
      icon: Calendar,
      number: "200+",
      label: "سنة",
      subtitle: "من التاريخ العريق",
      color: "text-gold",
      bgColor: "bg-gold/10"
    }
  ];

  const achievements = [
    {
      title: "مكتبة رقمية شاملة",
      description: "أكثر من 50,000 كتاب ومرجع رقمي",
      number: "50K+"
    },
    {
      title: "خريجون متميزون",
      description: "يشغلون مناصب مهمة حول العالم",
      number: "10K+"
    },
    {
      title: "شراكات دولية",
      description: "مع جامعات ومؤسسات تعليمية عريقة",
      number: "45+"
    },
    {
      title: "برامج تدريبية",
      description: "ورش ودورات متخصصة سنوياً",
      number: "120+"
    }
  ];

  return (
    <section id="statistics" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* العنوان */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-gold/20 text-primary px-4 py-2 rounded-full mb-6">
            <TrendingUp className="h-4 w-4" />
            <span className="text-sm font-medium">إحصائياتنا</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-primary mb-6 font-arabic-display">أرقام تتحدث عن التميز</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-arabic leading-relaxed">
            إنجازات وأرقام تعكس مكانة مشيخة التعليم الزيتوني ودورها الرائد في التعليم الإسلامي
          </p>
        </div>

        {/* الإحصائيات الرئيسية */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-20">
          {stats.map((stat, index) => (
            <Card key={index} className="group hover:shadow-2xl transition-all duration-500 bg-card border-border hover:border-primary/50 p-6 text-center transform hover:-translate-y-2 relative overflow-hidden">
              {/* زخرفة خلفية */}
              <div className={`absolute inset-0 ${stat.bgColor} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
              
              <div className={`mx-auto mb-4 w-16 h-16 ${stat.bgColor} rounded-full flex items-center justify-center shadow-xl group-hover:shadow-2xl transition-all duration-500 group-hover:scale-110 relative z-10`}>
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
              </div>
              <div className={`text-3xl font-bold ${stat.color} mb-2 group-hover:scale-105 transition-transform duration-300 relative z-10`}>
                {stat.number}
              </div>
              <div className="text-sm font-medium text-primary mb-1 relative z-10">
                {stat.label}
              </div>
              <div className="text-xs text-muted-foreground relative z-10">
                {stat.subtitle}
              </div>
            </Card>
          ))}
        </div>

        {/* الإنجازات */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {achievements.map((achievement, index) => (
            <Card key={index} className="group hover:shadow-card transition-all duration-300 bg-gradient-warm border-border hover:border-gold/50">
              <CardHeader className="text-center pb-2">
                <div className="text-3xl font-bold text-primary mb-2 group-hover:text-primary-light transition-colors">
                  {achievement.number}
                </div>
                <CardTitle className="text-lg text-primary group-hover:text-primary-light transition-colors">
                  {achievement.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {achievement.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* نمو سنوي */}
        <Card className="mt-16 p-8 bg-gradient-primary text-primary-foreground shadow-card">
          <div className="text-center">
            <TrendingUp className="h-12 w-12 mx-auto mb-4 opacity-90" />
            <h3 className="text-2xl font-bold mb-4">نمو مستمر وتطوير دائم</h3>
            <p className="text-lg opacity-90 max-w-3xl mx-auto leading-relaxed">
              نشهد نمواً مستمراً في أعداد الطلاب والبرامج التعليمية، مع تطوير دائم للمناهج والتقنيات 
              لضمان تقديم أفضل مستوى تعليمي يواكب متطلبات العصر مع الحفاظ على الأصالة العلمية.
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Statistics;