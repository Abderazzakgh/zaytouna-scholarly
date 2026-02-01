import { Calendar, User, ArrowLeft, Clock, Tag } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const News = () => {
  const newsItems = [
    {
      id: 1,
      title: "انطلاق التسجيل للعام الأكاديمي الجديد 2024-2025",
      excerpt: "فتح باب التسجيل للطلاب الجدد في جميع التخصصات مع تخفيضات خاصة للمتفوقين",
      date: "2024-01-15",
      author: "إدارة التسجيل",
      category: "تسجيل",
      readTime: "3 دقائق",
      image: "https://placehold.co/400x250?text=News",
      featured: true
    },
    {
      id: 2,
      title: "محاضرة خاصة: مناهج التفسير في العصر الحديث",
      excerpt: "محاضرة علمية قيمة يلقيها فضيلة الشيخ الدكتور محمد العثيمين حول تطور مناهج التفسير",
      date: "2024-01-12",
      author: "قسم الفعاليات",
      category: "محاضرات",
      readTime: "5 دقائق",
      image: "https://placehold.co/400x250?text=News"
    },
    {
      id: 3,
      title: "تطوير المكتبة الرقمية بإضافة 5000 كتاب جديد",
      excerpt: "إضافة مجموعة جديدة من الكتب المحققة والمراجع الحديثة في مختلف التخصصات",
      date: "2024-01-10",
      author: "قسم المكتبة",
      category: "تطوير",
      readTime: "2 دقائق",
      image: "https://placehold.co/400x250?text=News"
    },
    {
      id: 4,
      title: "نتائج مسابقة حفظ القرآن الكريم السنوية",
      excerpt: "إعلان أسماء الفائزين في المسابقة السنوية لحفظ القرآن الكريم وتكريم المتميزين",
      date: "2024-01-08",
      author: "لجنة المسابقات",
      category: "مسابقات",
      readTime: "4 دقائق",
      image: "https://placehold.co/400x250?text=News"
    },
    {
      id: 5,
      title: "شراكة جديدة مع جامعة الأزهر الشريف",
      excerpt: "توقيع اتفاقية تعاون أكاديمي مع جامعة الأزهر لتبادل الخبرات والطلاب",
      date: "2024-01-05",
      author: "إدارة الشراكات",
      category: "شراكات",
      readTime: "6 دقائق",
      image: "https://placehold.co/400x250?text=News"
    },
    {
      id: 6,
      title: "ورشة عمل: استخدام التقنيات الحديثة في التعليم",
      excerpt: "ورشة تدريبية للأساتذة حول توظيف التقنيات الحديثة في العملية التعليمية",
      date: "2024-01-03",
      author: "قسم التطوير",
      category: "تدريب",
      readTime: "3 دقائق",
      image: "https://placehold.co/400x250?text=News"
    }
  ];

  const getCategoryColor = (category: string) => {
    const colors = {
      "تسجيل": "bg-green-100 text-green-800",
      "محاضرات": "bg-blue-100 text-blue-800",
      "تطوير": "bg-purple-100 text-purple-800",
      "مسابقات": "bg-yellow-100 text-yellow-800",
      "شراكات": "bg-indigo-100 text-indigo-800",
      "تدريب": "bg-pink-100 text-pink-800"
    };
    return colors[category] || "bg-gray-100 text-gray-800";
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-SA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <section id="news" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* العنوان */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-gold/20 text-primary px-4 py-2 rounded-full mb-6">
            <Calendar className="h-4 w-4" />
            <span className="text-sm font-medium">آخر الأخبار</span>
          </div>
          
          <h2 className="text-4xl font-bold text-primary mb-6">الأخبار والفعاليات</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            تابع آخر الأخبار والفعاليات والمستجدات في مشيخة التعليم الزيتوني
          </p>
        </div>

        {/* الخبر المميز */}
        {newsItems.filter(item => item.featured).map((featuredNews) => (
          <Card key={featuredNews.id} className="mb-12 overflow-hidden bg-gradient-warm shadow-card hover:shadow-gold transition-all duration-300 group">
            <div className="md:flex">
              <div className="md:w-1/2">
                <div className="h-64 md:h-full bg-gradient-primary rounded-lg m-4 flex items-center justify-center">
                  <Calendar className="h-16 w-16 text-primary-foreground opacity-50" />
                </div>
              </div>
              <div className="md:w-1/2 p-8">
                <div className="flex items-center gap-4 mb-4">
                  <Badge className={getCategoryColor(featuredNews.category)}>
                    {featuredNews.category}
                  </Badge>
                  <Badge variant="outline" className="bg-primary text-primary-foreground">
                    خبر مميز
                  </Badge>
                </div>
                
                <h3 className="text-2xl font-bold text-primary mb-4 group-hover:text-primary-light transition-colors">
                  {featuredNews.title}
                </h3>
                
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {featuredNews.excerpt}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>{formatDate(featuredNews.date)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{featuredNews.readTime}</span>
                    </div>
                  </div>
                  
                  <Button variant="hero" size="sm">
                    قراءة المزيد
                    <ArrowLeft className="h-4 w-4 mr-2" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ))}

        {/* باقي الأخبار */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {newsItems.filter(item => !item.featured).map((news) => (
            <Card key={news.id} className="group hover:shadow-card transition-all duration-300 bg-card border-border hover:border-primary/30 overflow-hidden">
              <div className="h-48 bg-gradient-primary flex items-center justify-center">
                <Calendar className="h-12 w-12 text-primary-foreground opacity-50" />
              </div>
              
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge className={getCategoryColor(news.category)} variant="secondary">
                    {news.category}
                  </Badge>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    <span>{news.readTime}</span>
                  </div>
                </div>
                
                <CardTitle className="text-lg text-primary group-hover:text-primary-light transition-colors line-clamp-2">
                  {news.title}
                </CardTitle>
              </CardHeader>

              <CardContent>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-3 leading-relaxed">
                  {news.excerpt}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <User className="h-3 w-3" />
                    <span>{news.author}</span>
                  </div>
                  
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    <span>{formatDate(news.date)}</span>
                  </div>
                </div>
                
                <Button variant="outline" size="sm" className="w-full mt-4 group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                  قراءة المزيد
                  <ArrowLeft className="h-3 w-3 mr-2" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* زر عرض المزيد */}
        <div className="text-center">
          <Button variant="hero" size="lg">
            عرض جميع الأخبار
            <ArrowLeft className="h-5 w-5 mr-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default News;