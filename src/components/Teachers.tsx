import { Award, BookOpen, Users, Mail, Star, Calendar, GraduationCap } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useEffect, useState } from "react";
import { useTeachers } from "@/hooks/useSupabaseData";

interface Teacher {
  id: string;
  user_id?: string;
  name?: string;
  title?: string;
  specialization: string;
  experience?: string | number;
  students?: number;
  courses?: number;
  description?: string;
  image?: string;
  image_url?: string;
  experience_years?: number;
  bio?: string;
  qualifications?: string[];
  rating?: number;
  email?: string;
}

const Teachers = () => {
  const { data: supabaseTeachers = [], loading: teachersLoading } = useTeachers();
  const [teachers, setTeachers] = useState<Teacher[]>([]);

  useEffect(() => {
    if (supabaseTeachers && supabaseTeachers.length > 0) {
      // Process teachers from Supabase
      setTeachers(supabaseTeachers.map(teacher => {
        // Type assertion to handle potential missing properties
        const typedTeacher = teacher as Partial<Teacher>;
        return {
          ...typedTeacher,
          id: typedTeacher.id || Math.random().toString(),
          experience: typedTeacher.experience || `${typedTeacher.experience_years || 0} سنة`,
          rating: typedTeacher.rating || 4.5,
          email: typedTeacher.email || `contact-${typedTeacher.id || 'unknown'}@zaytouna.edu`,
          name: typedTeacher.name || 'معلم',
          specialization: typedTeacher.specialization || 'تخصص عام',
        };
      }));
    } else {
      // Fallback with organized teacher data
      setTeachers([
        {
          id: "1",
          name: "الشيخ الهادي تميمي",
          title: "أستاذ علوم القرآن",
          specialization: "التفسير والقراءات",
          experience: "25 سنة",
          experience_years: 25,
          students: 150,
          courses: 8,
          description: "حاصل على الإجازة في القراءات العشر ودكتوراه في التفسير وعلوم القرآن",
          image: "public/images/tumim.jpg",
          rating: 4.9,
          email: "hatemimi@zaytouna.edu",
          bio: "أستاذ متمرس في علوم القرآن الكريم، لديه إجازات متعددة في قراءات القرآن",
          qualifications: ["دكتوراه في التفسير", "إجازة في القراءات العشر", "أستاذ كبير"]
        },
        {
          id: "2",
          name: "الشيخ عبد المنعم بشر",
          title: "أستاذ الحديث الشريف",
          specialization: "علوم الحديث والسيرة",
          experience: "20 سنة",
          experience_years: 20,
          students: 120,
          courses: 6,
          description: "متخصص في الحديث النبوي والسيرة النبوية وله مؤلفات في علوم الحديث",
          image: "public/images/bichir.jpg",
          rating: 4.8,
          email: "abdelmonem@zaytouna.edu",
          bio: "أحد كبار المختصين في علوم الحديث الشريف، له أكثر من 15 مؤلف",
          qualifications: ["دكتوراه في الحديث", "أستاذ مشارك", "باحث متخصص"]
        },
        {
          id: "3",
          name: "الشيخ محمد كريم الصالحي",
          title: "أستاذ الفقه وأصوله",
          specialization: "الفقه المالكي وأصول الفقه",
          experience: "30 سنة",
          experience_years: 30,
          students: 95,
          courses: 10,
          description: "خبير في المذهب المالكي وأصول الفقه وله إجازات من علماء الأزهر الشريف",
          image: "public/images/mohammed.jpg",
          rating: 4.9,
          email: "mk.salehi@zaytouna.edu",
          bio: "أحد أبرز العلماء في الفقه المالكي، مفتي سابق، أستاذ الأزهر",
          qualifications: ["دكتوراه في الفقه", "إجازة من الأزهر", "مستشار شرعي"]
        },
        {
          id: "4",
          name: "الدكتور يوسف الفيلسوف",
          title: "أستاذ العلوم العقلية",
          specialization: "المنطق والفلسفة الإسلامية",
          experience: "18 سنة",
          experience_years: 18,
          students: 80,
          courses: 5,
          description: "دكتوراه في الفلسفة الإسلامية ومتخصص في المنطق والعلوم العقلية",
          image: "https://placehold.co/400x400?text=Dr+Youssef",
          rating: 4.6,
          email: "yphilosopher@zaytouna.edu",
          bio: "متخصص في العلوم العقلية، من كبار المفكرين المسلمين المعاصرين",
          qualifications: ["دكتوراه في الفلسفة", "أستاذ جامعي", "مفكر إسلامي"]
        },
        {
          id: "5",
          name: "الدكتورة فاطمة الزهراء",
          title: "أستاذة اللغة العربية",
          specialization: "النحو والصرف والبلاغة",
          experience: "15 سنة",
          experience_years: 15,
          students: 110,
          courses: 7,
          description: "ماجستير في اللغة العربية وآدابها ومتخصصة في النحو والبلاغة",
          image: "https://placehold.co/400x400?text=Dr+Fatima",
          rating: 4.7,
          email: "fzahra@zaytouna.edu",
          bio: "أحد أبرز المتخصصات في اللغة العربية، لها أكثر من 10 مؤلفات",
          qualifications: ["ماجستير لغة عربية", "دكتوراه في النحو", "أستاذة"]
        },
        {
          id: "6",
          name: "الشيخ أمين بلاقي",
          title: "أستاذ التاريخ الإسلامي",
          specialization: "التاريخ والحضارة الإسلامية",
          experience: "22 سنة",
          experience_years: 22,
          students: 130,
          courses: 9,
          description: "دكتوراه في التاريخ الإسلامي وباحث في تاريخ الحضارة الإسلامية",
          image: "public/images/amine.jpg",
          rating: 4.8,
          email: "amine.belaqui@zaytouna.edu",
          bio: "أحد أبرز المؤرخين المسلمين، يهتم بتوثيق الحضارة الإسلامية",
          qualifications: ["دكتوراه في التاريخ", "أستاذ متخصص", "باحث"]
        },
        {
          id: "7",
          name: "الدكتور محمد العربي",
          title: "مشرف أكاديمي",
          specialization: "الإشراف والإدارة الأكاديمية",
          experience: "15 سنة",
          experience_years: 15,
          students: 200,
          courses: 12,
          description: "مشرف على البرامج الأكاديمية ومسؤول عن تنسيق المواد والطلاب",
          image: "public/images/chalpi.jpeg",
          rating: 4.5,
          email: "marabi@zaytouna.edu",
          bio: "مشرف أكاديمي متمرس، مسؤول عن جودة العملية التعليمية",
          qualifications: ["دكتوراه في الإدارة", "مشرف", "مستشار"]
        },
        {
          id: "8",
          name: "الشيخ أبو بكر الجزائري",
          title: "أستاذ الفقه الحنبلي",
          specialization: "الفقه الحنبلي والفتوى",
          experience: "28 سنة",
          experience_years: 28,
          students: 140,
          courses: 11,
          description: "فقيه متخصص في الفقه الحنبلي وعضو هيئة كبار العلماء سابقاً",
          image: "https://placehold.co/400x400?text=Sheikh+Algerian",
          rating: 4.8,
          email: "abualgerian@zaytouna.edu",
          bio: "أحد كبار الفقهاء في المذهب الحنبلي، له العديد من الفتاوى الموثقة",
          qualifications: ["دكتوراه في الفقه الحنبلي", "عضو هيئة كبار العلماء", "فقيه"]
        },
        {
          id: "9",
          name: "الشيخ حسن الكتاني",
          title: "أستاذ علوم السنة",
          specialization: "السيرة النبوية وعلوم السنة",
          experience: "24 سنة",
          experience_years: 24,
          students: 160,
          courses: 9,
          description: "متخصص في السيرة النبوية وعلوم السنة النبوية المطهرة",
          image: "https://placehold.co/400x400?text=Sheikh+Kattani",
          rating: 4.7,
          email: "hkattani@zaytouna.edu",
          bio: "أحد أبرز المتخصصين في السيرة النبوية، له أكثر من 20 مؤلف في السنة النبوية",
          qualifications: ["دكتوراه في السيرة", "أستاذ متخصص", "باحث في السنة"]
        }
      ]);
    }
  }, [supabaseTeachers]);

  return (
    <section id="teachers" className="py-20 bg-gradient-warm">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/20 text-primary px-4 py-2 rounded-full mb-6">
            <Award className="h-4 w-4" />
            <span className="text-sm font-medium">الكادر التعليمي</span>
          </div>
          
          <h2 className="text-4xl font-bold text-primary mb-6">المدرسون المتخصصون</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            نخبة من أفضل العلماء والمدرسين المتخصصين في العلوم الشرعية والعقلية
          </p>
        </div>

        {teachersLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="overflow-hidden">
                <Skeleton className="h-24 w-24 rounded-full mx-auto mt-4" />
                <div className="p-4 space-y-2">
                  <Skeleton className="h-4 w-32 mx-auto" />
                  <Skeleton className="h-3 w-24 mx-auto" />
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teachers.map((teacher) => (
              <Card key={teacher.id} className="group hover:shadow-card transition-all duration-300 bg-card/90 backdrop-blur-sm border-border hover:border-primary/30 overflow-hidden">
                <CardHeader className="text-center pb-4">
                  <div className="mx-auto mb-4 w-24 h-24 bg-gradient-primary rounded-full overflow-hidden shadow-card group-hover:shadow-gold transition-all duration-300 group-hover:scale-105">
                    <img 
                      src={teacher.image || teacher.image_url || "https://placehold.co/400x400?text=teacher"} 
                      alt={teacher.name || "teacher"} 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const img = e.target as HTMLImageElement;
                        img.src = "https://placehold.co/400x400?text=" + encodeURIComponent(teacher.name || "teacher");
                      }}
                    />
                  </div>
                  
                  <h3 className="text-xl font-bold text-primary group-hover:text-primary-light transition-colors">
                    {teacher.name || "معلم"}
                  </h3>
                  
                  <p className="text-gold font-medium">{teacher.title || teacher.specialization}</p>
                  
                  <Badge variant="outline" className="mt-2 mx-auto">
                    {teacher.specialization}
                  </Badge>
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground text-center">
                    {teacher.description || teacher.bio || teacher.specialization}
                  </p>
                  
                  {/* Qualifications */}
                  {teacher.qualifications && teacher.qualifications.length > 0 && (
                    <div className="pt-2">
                      <div className="text-xs text-muted-foreground mb-1">المؤهلات:</div>
                      <div className="flex flex-wrap gap-1">
                        {teacher.qualifications.slice(0, 2).map((qual, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {qual}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {/* Rating */}
                  <div className="flex items-center justify-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i}
                        className={`h-3 w-3 ${
                          i < Math.floor(teacher.rating || 0) 
                            ? 'fill-gold text-gold' 
                            : 'text-muted'
                        }`}
                      />
                    ))}
                    <span className="text-xs text-muted-foreground mr-2">{(teacher.rating || 0).toFixed(1)}</span>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
                    <div className="text-center">
                      <div className="text-lg font-bold text-primary">{teacher.experience || teacher.experience_years || 0}</div>
                      <div className="text-xs text-muted-foreground">خبرة</div>
                    </div>
                  
                    <div className="text-center">
                      <div className="text-lg font-bold text-primary">{teacher.students || 0}</div>
                      <div className="text-xs text-muted-foreground">طالب</div>
                    </div>
                  
                    <div className="text-center">
                      <div className="text-lg font-bold text-primary">{teacher.courses || 0}</div>
                      <div className="text-xs text-muted-foreground">مادة</div>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-4">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Mail className="h-4 w-4 ml-2" />
                      راسل
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <BookOpen className="h-4 w-4 ml-2" />
                      المواد
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Teachers;
