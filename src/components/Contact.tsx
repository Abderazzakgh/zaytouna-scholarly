import { Mail, Phone, MapPin, Clock, Send, MessageCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: "الهاتف",
      details: ["+216 71 123 456", "+216 71 789 012"],
      description: "للاستفسارات العامة والتسجيل"
    },
    {
      icon: Mail,
      title: "البريد الإلكتروني",
      details: ["info@zaytouna-edu.tn", "admissions@zaytouna-edu.tn"],
      description: "لجميع الاستفسارات والمراسلات"
    },
    {
      icon: MapPin,
      title: "العنوان",
      details: ["شارع الزيتونة، المدينة العتيقة", "تونس العاصمة، تونس"],
      description: "مقر المشيخة الرئيسي"
    },
    {
      icon: Clock,
      title: "أوقات العمل",
      details: ["السبت - الخميس: 8:00 - 17:00", "الجمعة: 8:00 - 12:00"],
      description: "أوقات الدوام الرسمي"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-warm">
      <div className="container mx-auto px-4">
        {/* العنوان */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/20 text-primary px-4 py-2 rounded-full mb-6">
            <MessageCircle className="h-4 w-4" />
            <span className="text-sm font-medium">تواصل معنا</span>
          </div>
          
          <h2 className="text-4xl font-bold text-primary mb-6">اتصل بنا</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            نحن هنا للإجابة على جميع استفساراتكم ومساعدتكم في بدء رحلتكم التعليمية معنا. 
            لا تترددوا في التواصل معنا بأي وسيلة تناسبكم
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* معلومات التواصل */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-primary mb-6">معلومات التواصل</h3>
              <p className="text-muted-foreground mb-8">
                فريقنا مستعد لخدمتكم والإجابة على جميع استفساراتكم حول برامجنا التعليمية وشروط التسجيل
              </p>
            </div>

            <div className="grid gap-6">
              {contactInfo.map((info, index) => (
                <Card key={index} className="group hover:shadow-card transition-all duration-300 bg-card/90 backdrop-blur-sm border-border hover:border-primary/30">
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center shadow-soft group-hover:shadow-gold transition-all duration-300 group-hover:scale-110">
                        <info.icon className="h-6 w-6 text-primary-foreground" />
                      </div>
                      <div>
                        <CardTitle className="text-lg text-primary group-hover:text-primary-light transition-colors">
                          {info.title}
                        </CardTitle>
                        <p className="text-sm text-muted-foreground">{info.description}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-1">
                      {info.details.map((detail, detailIndex) => (
                        <p key={detailIndex} className="text-foreground font-medium">
                          {detail}
                        </p>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* خريطة أو معلومات إضافية */}
            <Card className="p-6 bg-gradient-primary text-primary-foreground shadow-card">
              <h4 className="text-lg font-bold mb-3">زيارة المشيخة</h4>
              <p className="opacity-90 mb-4">
                نرحب بزيارتكم لمقر المشيخة للتعرف على منشآتنا التعليمية والالتقاء بالكادر الأكاديمي. 
                يرجى التنسيق المسبق لضمان توفر المرشدين.
              </p>
              <Button variant="secondary" size="sm">
                <MapPin className="h-4 w-4 ml-2" />
                حدد موعد زيارة
              </Button>
            </Card>
          </div>

          {/* نموذج التواصل */}
          <div>
            <Card className="bg-card/90 backdrop-blur-sm shadow-card border-border">
              <CardHeader>
                <CardTitle className="text-2xl text-primary">إرسال رسالة</CardTitle>
                <p className="text-muted-foreground">
                  املأ النموذج أدناه وسنتواصل معك في أقرب وقت ممكن
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="firstName" className="text-sm font-medium text-foreground">
                      الاسم الأول *
                    </label>
                    <Input 
                      id="firstName" 
                      placeholder="أدخل اسمك الأول"
                      className="bg-background border-border focus:border-primary transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="lastName" className="text-sm font-medium text-foreground">
                      الاسم الأخير *
                    </label>
                    <Input 
                      id="lastName" 
                      placeholder="أدخل اسمك الأخير"
                      className="bg-background border-border focus:border-primary transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-foreground">
                    البريد الإلكتروني *
                  </label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="example@email.com"
                    className="bg-background border-border focus:border-primary transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium text-foreground">
                    رقم الهاتف
                  </label>
                  <Input 
                    id="phone" 
                    type="tel" 
                    placeholder="+216 XX XXX XXX"
                    className="bg-background border-border focus:border-primary transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-medium text-foreground">
                    الموضوع *
                  </label>
                  <Input 
                    id="subject" 
                    placeholder="موضوع الرسالة"
                    className="bg-background border-border focus:border-primary transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-foreground">
                    الرسالة *
                  </label>
                  <Textarea 
                    id="message" 
                    placeholder="اكتب رسالتك هنا..."
                    rows={6}
                    className="bg-background border-border focus:border-primary transition-colors resize-none"
                  />
                </div>

                <Button variant="hero" size="lg" className="w-full">
                  <Send className="h-5 w-5 ml-2" />
                  إرسال الرسالة
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  بإرسال هذا النموذج، فإنك توافق على سياسة الخصوصية الخاصة بنا
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;