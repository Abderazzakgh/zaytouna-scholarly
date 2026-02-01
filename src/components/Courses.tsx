import { BookOpen, Clock, Users, Star, ArrowLeft } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const Courses = () => {
  const courses = [
    {
      id: 1,
      title: "علوم القرآن الكريم",
      description: "دراسة شاملة لعلوم القرآن الكريم تشمل التفسير والقراءات وأسباب النزول",
      instructor:"الشيخ الهادي تميمي" ,
      duration: "12 أسبوع",
      students: 85,
      rating: 4.9,
      level: "متوسط",
      category: "علوم شرعية"
    },
    {
      id: 2,
      title: "الحديث النبوي الشريف",
      description: "دراسة الأحاديث النبوية وعلوم الحديث والجرح والتعديل",
      instructor:"الشيخ عبد المنعم بشر",
      duration: "10 أسابيع",
      students: 92,
      rating: 4.8,
      level: "مبتدئ",
      category: "علوم شرعية"
    },
    {
      id: 3,
      title: "أصول الفقه",
      description: "القواعد الأساسية في استنباط الأحكام الشرعية من مصادرها",
      instructor: "الشيخ محمد كريم الصالحي",
      duration: "16 أسبوع",
      students: 67,
      rating: 4.7,
      level: "متقدم",
      category: "علوم شرعية"
    },
    {
      id: 4,
      title: "المنطق والفلسفة",
      description: "أسس التفكير المنطقي والفلسفة الإسلامية والعلوم العقلية",
      instructor: "الدكتور يوسف الفيلسوف",
      duration: "14 أسبوع",
      students: 54,
      rating: 4.6,
      level: "متقدم",
      category: "علوم عقلية"
    },
    {
      id: 5,
      title: "اللغة العربية وآدابها",
      description: "النحو والصرف والبلاغة والأدب العربي الكلاسيكي",
      instructor: "الشيخ امين بلاقي",
      duration: "18 أسبوع",
      students: 78,
      rating: 4.8,
      level: "مبتدئ",
      category: "علوم لغوية"
    },
    {
      id: 6,
      title: "التاريخ الإسلامي",
      description: "دراسة تاريخ الحضارة الإسلامية من العهد النبوي حتى العصر الحديث",
      instructor: "الشيخ الشاذلي النقاش",
      duration: "12 أسبوع",
      students: 95,
      rating: 4.9,
      level: "متوسط",
      category: "تاريخ"
    }
  ];

  const getLevelColor = (level: string) => {
    switch (level) {
      case "مبتدئ": return "bg-green-100 text-green-800";
      case "متوسط": return "bg-yellow-100 text-yellow-800";
      case "متقدم": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <section id="courses" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* العنوان */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-gold/20 text-primary px-4 py-2 rounded-full mb-6">
            <BookOpen className="h-4 w-4" />
            <span className="text-sm font-medium">مناهجنا التعليمية</span>
          </div>
          
          <h2 className="text-4xl font-bold text-primary mb-6">المواد الدراسية</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            نقدم مجموعة شاملة من المواد في العلوم الشرعية والعقلية على يد نخبة من أفضل المدرسين المتخصصين
          </p>
        </div>

        {/* المواد الدراسية */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <Card key={course.id} className="group hover:shadow-card transition-all duration-300 bg-card border-border hover:border-gold/50">
              <CardHeader>
                <div className="flex items-start justify-between mb-4">
                  <Badge variant="secondary" className={getLevelColor(course.level)}>
                    {course.level}
                  </Badge>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Star className="h-4 w-4 fill-gold text-gold" />
                    <span>{course.rating}</span>
                  </div>
                </div>
                
                <CardTitle className="text-xl text-primary group-hover:text-primary-light transition-colors">
                  {course.title}
                </CardTitle>
                
                <p className="text-muted-foreground mt-2 line-clamp-3">
                  {course.description}
                </p>
              </CardHeader>

              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="h-4 w-4" />
                    <span>{course.instructor}</span>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>{course.duration}</span>
                    </div>
                    
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Users className="h-4 w-4" />
                      <span>{course.students} طالب</span>
                    </div>
                  </div>

                  <Badge variant="outline" className="text-xs">
                    {course.category}
                  </Badge>
                </div>
              </CardContent>

              <CardFooter>
                <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                  عرض التفاصيل
                  <ArrowLeft className="h-4 w-4 mr-2" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* زر عرض المزيد */}
        <div className="text-center mt-12">
          <Button variant="hero" size="lg">
            عرض جميع المواد
            <ArrowLeft className="h-5 w-5 mr-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Courses;