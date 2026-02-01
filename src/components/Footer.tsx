import { BookOpen, Mail, Phone, MapPin, Heart, Facebook, Twitter, Youtube, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const Footer = () => {
  const quickLinks = [
    { name: "الرئيسية", href: "#home" },
    { name: "المواد الدراسية", href: "#courses" },
    { name: "المدرسين", href: "#teachers" },
    { name: "عن المشيخة", href: "#about" },
    { name: "التواصل", href: "#contact" }
  ];

  const academicLinks = [
    { name: "علوم القرآن", href: "#quran" },
    { name: "الحديث الشريف", href: "#hadith" },
    { name: "الفقه وأصوله", href: "#fiqh" },
    { name: "العلوم العقلية", href: "#logic" },
    { name: "اللغة العربية", href: "#arabic" }
  ];

  const socialLinks = [
    { icon: Facebook, href: "#", name: "فيسبوك" },
    { icon: Twitter, href: "#", name: "تويتر" },
    { icon: Youtube, href: "#", name: "يوتيوب" },
    { icon: Instagram, href: "#", name: "إنستغرام" }
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* القسم الرئيسي */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* معلومات المشيخة */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="bg-gold p-2 rounded-lg">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-bold font-arabic-display">مشيخة التعليم الزيتوني</h3>
                <p className="text-sm opacity-80 font-arabic">للعلوم الشرعية والعقلية</p>
              </div>
            </div>
            
            <p className="text-sm opacity-90 leading-relaxed font-arabic">
              مؤسسة تعليمية عريقة تأسست منذ أكثر من قرنين، تواصل رسالتها في نشر العلم 
              والمعرفة وتخريج العلماء والمفكرين المتميزين.
            </p>

            {/* وسائل التواصل الاجتماعي */}
            <div>
              <h4 className="font-semibold mb-3">تابعونا</h4>
              <div className="flex gap-2">
                {socialLinks.map((social, index) => (
                  <Button 
                    key={index} 
                    variant="outline" 
                    size="sm" 
                    className="w-10 h-10 p-0 bg-transparent border-primary-foreground/20 hover:bg-gold hover:border-gold hover:text-primary"
                  >
                    <social.icon className="h-4 w-4" />
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* روابط سريعة */}
          <div>
            <h4 className="font-bold text-lg mb-6">روابط سريعة</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href} 
                    className="text-sm opacity-80 hover:opacity-100 hover:text-gold transition-all duration-200 block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* الأقسام الأكاديمية */}
          <div>
            <h4 className="font-bold text-lg mb-6">الأقسام الأكاديمية</h4>
            <ul className="space-y-3">
              {academicLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href} 
                    className="text-sm opacity-80 hover:opacity-100 hover:text-gold transition-all duration-200 block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* معلومات التواصل */}
          <div>
            <h4 className="font-bold text-lg mb-6">معلومات التواصل</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 mt-0.5 opacity-80" />
                <div className="text-sm opacity-90">
                  <p>شارع الزيتونة، المدينة العتيقة</p>
                  <p>تونس العاصمة، تونس</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 opacity-80" />
                <div className="text-sm opacity-90">
                  <p>+216 71 123 456</p>
                  <p>+216 71 789 012</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 opacity-80" />
                <div className="text-sm opacity-90">
                  <p>info@zaytouna-edu.tn</p>
                  <p>admissions@zaytouna-edu.tn</p>
                </div>
              </div>
            </div>

            {/* نشرة إخبارية */}
            <div className="mt-6 pt-6 border-t border-primary-foreground/20">
              <h5 className="font-semibold mb-3">اشترك في نشرتنا الإخبارية</h5>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="بريدك الإلكتروني"
                  className="flex-1 px-3 py-2 text-sm bg-primary-foreground/10 border border-primary-foreground/20 rounded-md focus:outline-none focus:border-gold transition-colors text-primary-foreground placeholder:text-primary-foreground/60"
                />
                <Button variant="secondary" size="sm">
                  اشترك
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Separator className="bg-primary-foreground/20" />

      {/* القسم السفلي */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm opacity-80 text-center md:text-right">
            <p>© 2024 مشيخة التعليم الزيتوني. جميع الحقوق محفوظة.</p>
          </div>
          
          <div className="flex items-center gap-4 text-sm opacity-80">
            <a href="#privacy" className="hover:text-gold transition-colors">سياسة الخصوصية</a>
            <span>|</span>
            <a href="#terms" className="hover:text-gold transition-colors">شروط الاستخدام</a>
            <span>|</span>
            <a href="#sitemap" className="hover:text-gold transition-colors">خريطة الموقع</a>
          </div>
          
          <div className="flex items-center gap-2 text-sm">
            <span className="opacity-80">صنع بـ</span>
            <Heart className="h-4 w-4 text-gold fill-current" />
            <span className="opacity-80">في تونس</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;