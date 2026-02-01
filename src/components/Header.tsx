import { Menu, User, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { UserNav } from "./UserNav";
import { useAuth } from "@/hooks/useAuth";

const Header = () => {
  const { user } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed w-full top-0 z-50 transition-all duration-300 ${isScrolled
      ? 'bg-background/95 backdrop-blur-md shadow-card border-b border-border/50'
      : 'bg-transparent'
      }`}>
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* الشعار والعنوان */}
          <div className="flex items-center gap-3">
            <div className="bg-gradient-hero p-2 rounded-xl shadow-glow animate-float glow-effect">
              <img
                src="/images/logo.webp"
                alt="شعار مشيخة التعليم الزيتوني"
                className="h-10 w-10 object-contain"
              />
            </div>
            <div className="text-right">
              <h1 className="text-xl lg:text-2xl font-bold gradient-text font-arabic-display">
                مشيخة التعليم الزيتوني
              </h1>
              <p className="text-sm text-muted-foreground font-arabic">للعلوم الشرعية والعقلية</p>
            </div>
          </div>

          {/* التنقل الرئيسي */}
          <nav className="hidden lg:flex items-center gap-8">
            <a href="#home" className="text-foreground hover:text-primary transition-all duration-300 font-medium relative group">
              الرئيسية
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#courses" className="text-foreground hover:text-primary transition-all duration-300 font-medium relative group">
              المواد الدراسية
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#teachers" className="text-foreground hover:text-primary transition-all duration-300 font-medium relative group">
              المدرسين
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#academic-library" className="text-foreground hover:text-primary transition-all duration-300 font-medium relative group">
              المكتبة الأكاديمية
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#about" className="text-foreground hover:text-primary transition-all duration-300 font-medium relative group">
              عن المشيخة
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#contact" className="text-foreground hover:text-primary transition-all duration-300 font-medium relative group">
              التواصل
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
          </nav>

          {/* أزرار العمل */}
          <div className="flex items-center gap-3">
            {user ? (
              <UserNav />
            ) : (
              <>
                <Button variant="outline" size="sm" className="hidden md:flex" asChild>
                  <Link to="/login">
                    <User className="h-4 w-4 ml-2" />
                    تسجيل الدخول
                  </Link>
                </Button>
                <Button variant="gold" size="sm" className="hidden md:flex" asChild>
                  <Link to="/login">
                    التسجيل
                  </Link>
                </Button>
              </>
            )}
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* القائمة المحمولة */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 p-4 bg-card rounded-xl shadow-card border border-border/50 animate-fade-in">
            <nav className="flex flex-col gap-4">
              <a href="#home" className="text-foreground hover:text-primary transition-colors font-medium py-2">الرئيسية</a>
              <a href="#courses" className="text-foreground hover:text-primary transition-colors font-medium py-2">المواد الدراسية</a>
              <a href="#teachers" className="text-foreground hover:text-primary transition-colors font-medium py-2">المدرسين</a>
              <a href="#academic-library" className="text-foreground hover:text-primary transition-colors font-medium py-2">المكتبة الأكاديمية</a>
              <a href="#about" className="text-foreground hover:text-primary transition-colors font-medium py-2">عن المشيخة</a>
              <a href="#contact" className="text-foreground hover:text-primary transition-colors font-medium py-2">التواصل</a>
              <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-border">
                <Button variant="outline" size="sm" asChild>
                  <Link to="/login">
                    <User className="h-4 w-4 ml-2" />
                    تسجيل الدخول
                  </Link>
                </Button>
                <Button variant="gold" size="sm" asChild>
                  <Link to="/login">
                    التسجيل
                  </Link>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;