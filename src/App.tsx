import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/context/AuthContext";
import Index from "./pages/Index";
import Login from "./pages/Login";
import UnifiedEducationalDashboard from './pages/UnifiedEducationalDashboard';
import LiveClass from "./pages/LiveClass";
import Courses from "./pages/Courses";
import Discussions from "./pages/Discussions";
import UserManagement from "./pages/UserManagement";
import AIAssessment from "./pages/AIAssessment";
import LectureManagement from "./pages/LectureManagement";
import LibraryManagement from "./pages/LibraryManagement";
import ExamSystem from "./pages/ExamSystem";
import CertificationSystem from "./pages/CertificationSystem";
import LiveBroadcastSystem from "./pages/LiveBroadcastSystem";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";
import AcademicLibrary from "@/components/AcademicLibrary";
import ScrollToTop from "./components/ScrollToTop";
import AuthGuard from "./components/AuthGuard";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <BrowserRouter>
          <Toaster />
          <Sonner />
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<AuthGuard><UnifiedEducationalDashboard /></AuthGuard>} />
            <Route path="/student-dashboard" element={<AuthGuard><UnifiedEducationalDashboard /></AuthGuard>} />
            <Route path="/teacher-dashboard" element={<AuthGuard><UnifiedEducationalDashboard /></AuthGuard>} />
            <Route path="/admin-dashboard" element={<AuthGuard><UnifiedEducationalDashboard /></AuthGuard>} />
            <Route path="/communications" element={<AuthGuard><LiveBroadcastSystem /></AuthGuard>} />
            <Route path="/courses" element={<AuthGuard><Courses /></AuthGuard>} />
            <Route path="/sharia-subjects" element={<AuthGuard><Courses /></AuthGuard>} />
            <Route path="/discussions" element={<AuthGuard><Discussions /></AuthGuard>} />
            <Route path="/live/:classId" element={<AuthGuard><LiveClass /></AuthGuard>} />
            <Route path="/user-management" element={<AuthGuard><UserManagement /></AuthGuard>} />
            <Route path="/ai-assessment" element={<AuthGuard><AIAssessment /></AuthGuard>} />
            <Route path="/library-management" element={<AuthGuard><LibraryManagement /></AuthGuard>} />
            <Route path="/academic-library" element={<AcademicLibrary />} />
            <Route path="/exam-system" element={<AuthGuard><ExamSystem /></AuthGuard>} />
            <Route path="/certification-system" element={<AuthGuard><CertificationSystem /></AuthGuard>} />
            <Route path="/lecture-management" element={<AuthGuard><LectureManagement /></AuthGuard>} />
            <Route path="/settings" element={<AuthGuard><Settings /></AuthGuard>} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;