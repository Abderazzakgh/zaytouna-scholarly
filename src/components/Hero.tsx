import { ArrowLeft, BookOpen, Users, Award, Play, Star, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-image.jpg";

const Hero = () => {
  return (
    <section id="home" className="relative bg-gradient-warm pt-32 pb-20 min-h-screen flex items-center overflow-hidden">
      {/* الخلفية */}
      <div className="absolute inset-0 opacity-20">
        <img 
          src={heroImage} 
          alt="التعليم الزيتوني" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 to-background/60"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* المحتوى الرئيسي */}
          <div className="text-center lg:text-right animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-gold/20 text-primary px-4 py-2 rounded-full mb-6">
              <Award className="h-4 w-4" />
              <span className="text-sm font-medium">تعليم أصيل منذ قرون</span>
            </div>
            
            <h1 className="text-4xl lg:text-7xl font-bold mb-6 leading-tight font-arabic-display">
              <span className="gradient-text animate-gradient-shift">مشيخة التعليم</span>
              <span className="text-gold block animate-bounce-gentle gradient-text">الزيتوني</span>
            </h1>
            
            <p className="text-xl lg:text-2xl text-muted-foreground mb-8 max-w-2xl font-arabic leading-relaxed">
              منارة العلم والمعرفة في تعليم العلوم الشرعية والعقلية، نواصل رسالتنا التعليمية 
              العريقة بأحدث الوسائل التقنية لخدمة طلاب العلم في كل مكان
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <Button variant="hero" size="lg" className="text-lg px-8 py-6 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300" asChild>
                <Link to="/login">
                  ابدأ رحلة التعلم
                  <ArrowLeft className="h-5 w-5 mr-2" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 py-6 border-2 hover:border-primary hover:bg-primary hover:text-white transition-all duration-300">
                <BookOpen className="h-5 w-5 ml-2" />
                استكشف المواد
              </Button>
              <Button variant="ghost" size="lg" className="text-lg px-8 py-6 hover:bg-primary/10 text-primary border border-primary/30 hover:border-primary transition-all duration-300">
                <Play className="h-5 w-5 ml-2" />
                جولة فيديو
              </Button>
            </div>

            {/* الإحصائيات */}
            <div className="grid grid-cols-3 gap-6">
              <Card className="card-luxury p-6 text-center glass-effect hover:glow-effect transform hover:scale-105 transition-all duration-300">
                <div className="text-3xl font-bold gradient-text mb-2 animate-heart-beat">500+</div>
                <div className="text-sm text-muted-foreground">طالب مسجل</div>
              </Card>
              <Card className="card-luxury p-6 text-center glass-effect hover:glow-effect transform hover:scale-105 transition-all duration-300">
                <div className="text-3xl font-bold gradient-text mb-2 animate-heart-beat">25+</div>
                <div className="text-sm text-muted-foreground">مدرس متخصص</div>
              </Card>
              <Card className="card-luxury p-6 text-center glass-effect hover:glow-effect transform hover:scale-105 transition-all duration-300">
                <div className="text-3xl font-bold gradient-text mb-2 animate-heart-beat">15+</div>
                <div className="text-sm text-muted-foreground">مادة دراسية</div>
              </Card>
            </div>
          </div>

          {/* العناصر المرئية */}
          <div className="relative">
            {/* عنصر خلفي زخرفي */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-primary/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-gold/10 rounded-full blur-3xl animate-pulse"></div>
            
            <div className="grid grid-cols-2 gap-6 relative z-10">
              <Card className="card-luxury p-6 bg-gradient-hero text-primary-foreground shadow-elegant animate-float interactive-card">
                <BookOpen className="h-8 w-8 mb-4 animate-bounce-gentle" />
                <h3 className="font-bold mb-2">علوم القرآن</h3>
                <p className="text-sm opacity-90">تفسير وقراءات وعلوم القرآن الكريم</p>
              </Card>
              
              <Card className="card-luxury p-6 bg-gradient-elegant text-primary shadow-elegant translate-y-8 interactive-card">
                <Users className="h-8 w-8 mb-4 text-primary animate-rotate-gentle" />
                <h3 className="font-bold mb-2 text-primary">الحديث الشريف</h3>
                <p className="text-sm text-muted-foreground">علوم الحديث والسنة النبوية الشريفة</p>
              </Card>
              
              <Card className="card-luxury p-6 bg-card shadow-elegant translate-y-4 interactive-card pulse-border">
                <Award className="h-8 w-8 mb-4 text-gold animate-glow" />
                <h3 className="font-bold mb-2 text-primary">الفقه والأصول</h3>
                <p className="text-sm text-muted-foreground">أصول الفقه والقواعد الفقهية</p>
              </Card>
              
              <Card className="card-luxury p-6 bg-gradient-secondary text-primary shadow-gold interactive-card">
                <BookOpen className="h-8 w-8 mb-4 animate-heart-beat" />
                <h3 className="font-bold mb-2">العلوم العقلية</h3>
                <p className="text-sm">المنطق والفلسفة والعلوم الطبيعية</p>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;