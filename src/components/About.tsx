import { Award, BookOpen, Users, Heart, Target, Lightbulb } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const About = () => {
  const values = [
    {
      icon: Heart,
      title: "الأصالة والمعاصرة",
      description: "نحافظ على التراث العلمي الأصيل مع توظيف أحدث الوسائل التقنية في التعليم"
    },
    {
      icon: Target,
      title: "التميز الأكاديمي",
      description: "نسعى للتميز في تقديم التعليم عالي الجودة في العلوم الشرعية والعقلية"
    },
    {
      icon: Lightbulb,
      title: "التفكير النقدي",
      description: "نربي الطلاب على التفكير النقدي والتحليل العميق للنصوص والمسائل العلمية"
    },
    {
      icon: Users,
      title: "الشمولية",
      description: "نوفر تعليماً شاملاً يجمع بين العلوم الشرعية والعقلية في منهج متكامل"
    }
  ];

  const achievements = [
    { number: "200+", label: "سنة من التاريخ العريق" },
    { number: "10,000+", label: "خريج على مر التاريخ" },
    { number: "50+", label: "دولة يدرس فيها خريجونا" },
    { number: "15+", label: "مؤلف ومرجع علمي" }
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* العنوان الرئيسي */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-gold/20 text-primary px-4 py-2 rounded-full mb-6">
            <Award className="h-4 w-4" />
            <span className="text-sm font-medium">تاريخنا العريق</span>
          </div>
          
          <h2 className="text-4xl font-bold text-primary mb-6">عن مشيخة التعليم الزيتوني</h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
            مؤسسة تعليمية عريقة تأسست منذ أكثر من قرنين من الزمان، تواصل رسالتها في نشر العلم والمعرفة 
            وتخريج العلماء والمفكرين الذين أثروا الحضارة الإسلامية والإنسانية
          </p>
        </div>

        {/* المحتوى الرئيسي */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* النص */}
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-primary mb-6">رسالتنا ورؤيتنا</h3>
            
            <div className="space-y-4 text-muted-foreground">
              <p className="text-lg leading-relaxed">
                تعد مشيخة التعليم الزيتوني من أعرق المؤسسات التعليمية في العالم الإسلامي، حيث تأسست 
                في القرن الثامن عشر كمنارة للعلم والمعرفة. نفخر بتراثنا العلمي العريق الذي امتد عبر القرون.
              </p>
              
              <p className="text-lg leading-relaxed">
                نسعى لتكوين جيل من العلماء والمفكرين المتمكنين من العلوم الشرعية والعقلية، القادرين على 
                مواجهة تحديات العصر بفكر أصيل ومنهج علمي رصين، مع الحفاظ على الهوية الإسلامية الأصيلة.
              </p>
              
              <p className="text-lg leading-relaxed">
                من خلال مناهجنا المطورة وكادرنا التعليمي المتميز، نقدم تعليماً عالي الجودة يجمع بين 
                الأصالة والمعاصرة، لإعداد خريجين مؤهلين للإسهام في النهضة الحضارية المعاصرة.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-6">
              <div className="flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full">
                <BookOpen className="h-4 w-4 text-primary" />
                <span className="text-primary font-medium">تعليم أصيل</span>
              </div>
              <div className="flex items-center gap-2 bg-gold/20 px-4 py-2 rounded-full">
                <Award className="h-4 w-4 text-gold" />
                <span className="text-gold font-medium">معايير عالمية</span>
              </div>
              <div className="flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full">
                <Users className="h-4 w-4 text-primary" />
                <span className="text-primary font-medium">مجتمع تعليمي</span>
              </div>
            </div>
          </div>

          {/* الإنجازات */}
          <div className="grid grid-cols-2 gap-6">
            {achievements.map((achievement, index) => (
              <Card key={index} className="p-6 text-center bg-gradient-warm shadow-card hover:shadow-gold transition-all duration-300 group">
                <div className="text-3xl font-bold text-primary mb-2 group-hover:text-primary-light transition-colors">
                  {achievement.number}
                </div>
                <div className="text-sm text-muted-foreground">
                  {achievement.label}
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* القيم والمبادئ */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-primary text-center mb-12">قيمنا ومبادئنا</h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="group hover:shadow-card transition-all duration-300 bg-card border-border hover:border-primary/30">
                <CardHeader className="text-center">
                  <div className="mx-auto mb-4 w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center shadow-soft group-hover:shadow-gold transition-all duration-300 group-hover:scale-110">
                    <value.icon className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-lg text-primary group-hover:text-primary-light transition-colors">
                    {value.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground text-center leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* الرؤية المستقبلية */}
        <Card className="p-8 bg-gradient-primary text-primary-foreground shadow-card">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">رؤيتنا للمستقبل</h3>
            <p className="text-lg opacity-90 max-w-3xl mx-auto leading-relaxed">
              نتطلع لأن نكون المرجع الأول في التعليم الإسلامي الأصيل على مستوى العالم، 
              ونسعى لتوسيع نطاق خدماتنا التعليمية لتشمل طلاب العلم في كافة أنحاء العالم 
              من خلال التقنيات الحديثة والمنصات الرقمية المتطورة.
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default About;