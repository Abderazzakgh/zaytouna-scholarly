import Header from "@/components/Header";
import Hero from "@/components/Hero";
import AcademicSystem from "@/components/AcademicSystem";
import Courses from "@/components/Courses";
import Statistics from "@/components/Statistics";
import Features from "@/components/Features";
import Teachers from "@/components/Teachers";
import News from "@/components/News";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import AcademicLibrary from "@/components/AcademicLibrary";
import ScrollToTop from "@/components/ScrollToTop";
import { useSmoothScroll } from "@/hooks/useScrollAnimation";

const Index = () => {
  useSmoothScroll();

  return (
    <div className="min-h-screen bg-background smooth-scroll" dir="rtl">
      <Header />
      <Hero />
      <AcademicSystem />
      <Courses />
      <Statistics />
      <Features />
      <Teachers />
      <AcademicLibrary />
      <News />
      <About />
      <Contact />
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Index;
