import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Send, 
  MessageSquare, 
  Users, 
  BookOpen,
  Calendar,
  Clock,
  CheckCircle,
  AlertCircle,
  UserCheck,
  UserX,
  Shield,
  Bell,
  Settings,
  Eye,
  Edit,
  Trash2,
  Reply,
  Forward,
  Archive,
  Star,
  Paperclip,
  Search,
  Filter,
  Phone,
  Video,
  Copy,
  MoreHorizontal,
  Pin,
  Volume2,
  VolumeX,
  Download,
  Upload,
  Link,
  Hash,
  AtSign,
  Smile,
  FileText,
  Image,
  File,
  Mic,
  Heart,
  ThumbsUp,
  ThumbsDown,
  Share2,
  ExternalLink,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  RotateCcw,
  Check,
  X,
  Flag,
  Mail,
  PhoneCall,
  Play,
  Pause,
  Square,
  Maximize,
  Minimize,
  Wifi,
  WifiOff,
  Battery,
  BatteryCharging,
  Monitor,
  MonitorSpeaker,
  Speaker,
  MicOff,
  Camera,
  CameraOff,
  ScreenShare,
  ScreenShareOff,
  Users2,
  UserPlus,
  UserMinus,
  UserCog,
  Award,
  Trophy,
  Target,
  TrendingUp,
  BarChart3,
  PieChart,
  Activity,
  Zap,
  Lock,
  Unlock,
  Key,
  LogOut,
  LogIn,
  RefreshCw,
  Repeat,
  Shuffle,
  SkipBack,
  SkipForward,
  CornerUpLeft,
  CornerUpRight,
  CornerDownLeft,
  CornerDownRight,
  Bookmark
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

// Define types
interface LiveStream {
  id: string;
  title: string;
  description: string;
  subject: string;
  teacherId: string;
  teacherName: string;
  startTime: string;
  endTime: string;
  participants: string[];
  status: 'scheduled' | 'live' | 'ended';
  recordingAvailable: boolean;
  chatEnabled: boolean;
  materials?: string[];
}

interface RecordedLesson {
  id: string;
  title: string;
  description: string;
  subject: string;
  teacherId: string;
  teacherName: string;
  dateRecorded: string;
  duration: string;
  views: number;
  likes: number;
  downloaded: boolean;
  bookmarked: boolean;
  filePath: string;
}

interface Subject {
  id: string;
  name: string;
  code: string;
  teacherId: string;
  teacherName: string;
  studentsCount: number;
  status: 'active' | 'inactive';
}

interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: 'admin' | 'teacher' | 'student';
  recipientId: string;
  recipientName: string;
  recipientRole: 'admin' | 'teacher' | 'student';
  subject: string;
  content: string;
  timestamp: string;
  status: 'sent' | 'delivered' | 'read';
  priority: 'low' | 'medium' | 'high';
  attachments?: string[];
}

const UnifiedEducationalSystem = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isLiveStreaming, setIsLiveStreaming] = useState(false);
  const [selectedStream, setSelectedStream] = useState<string | null>(null);
  const [chatMessages, setChatMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [videoEnabled, setVideoEnabled] = useState(false);
  const [screenSharing, setScreenSharing] = useState(false);
  const [showComposeModal, setShowComposeModal] = useState(false);

  // Mock data
  const [liveStreams, setLiveStreams] = useState<LiveStream[]>([
    {
      id: "1",
      title: "السيرة النبوية - الحلقة 1",
      description: "السيرة النبوية للدكتور محمد الصالحي",
      subject: "السيرة النبوية",
      teacherId: "teacher1",
      teacherName: "الدكتور محمد الصالحي",
      startTime: "2024-01-20T10:00:00",
      endTime: "2024-01-20T11:30:00",
      participants: ["student1", "student2", "student3"],
      status: "live",
      recordingAvailable: true,
      chatEnabled: true
    },
    {
      id: "2",
      title: "أحكام الصلاة",
      description: "شرح مفصل لأحكام الصلاة في الفقه الإسلامي",
      subject: "الفقة الإسلامي",
      teacherId: "teacher2",
      teacherName: "الشيخ عبد المنعم بشر",
      startTime: "2024-01-22T14:00:00",
      endTime: "2024-01-22T15:00:00",
      participants: [],
      status: "scheduled",
      recordingAvailable: false,
      chatEnabled: true
    }
  ]);

  const [recordedLessons, setRecordedLessons] = useState<RecordedLesson[]>([
    {
      id: "1",
      title: "مقدمة في علوم القرآن",
      description: "المحاضرة الأولى في سلسلة علوم القرآن الكريم",
      subject: "علوم القرآن",
      teacherId: "teacher1",
      teacherName: "الشيخ الهادي تميمي",
      dateRecorded: "2024-01-15",
      duration: "55 دقيقة",
      views: 245,
      likes: 32,
      downloaded: false,
      bookmarked: true,
      filePath: "/recordings/quran-intro.mp4"
    },
    {
      id: "2",
      title: "أحكام الطهارة",
      description: "شرح مفصل لأحكام الطهارة في الفقه الإسلامي",
      subject: "الفقة الإسلامي",
      teacherId: "teacher2",
      teacherName: "الشيخ عبد المنعم بشر",
      dateRecorded: "2024-01-18",
      duration: "48 دقيقة",
      views: 187,
      likes: 28,
      downloaded: true,
      bookmarked: false,
      filePath: "/recordings/purification-rules.mp4"
    }
  ]);

  const [subjects, setSubjects] = useState<Subject[]>([
    {
      id: "1",
      name: "علوم القرآن الكريم",
      code: "QUR101",
      teacherId: "teacher1",
      teacherName: "الشيخ الهادي تميمي",
      studentsCount: 45,
      status: "active"
    },
    {
      id: "2",
      name: "علوم الحديث الشريف",
      code: "HAD201",
      teacherId: "teacher2",
      teacherName: "الشيخ عبد المنعم بشر",
      studentsCount: 38,
      status: "active"
    },
    {
      id: "3",
      name: "السيرة النبوية",
      code: "SIR301",
      teacherId: "teacher3",
      teacherName: "الدكتور محمد الصالحي",
      studentsCount: 52,
      status: "active"
    }
  ]);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      senderId: "admin1",
      senderName: "المشرف العام",
      senderRole: "admin",
      recipientId: "teacher1",
      recipientName: "الشيخ الهادي تميمي",
      recipientRole: "teacher",
      subject: "جدول الدروس الجديد",
      content: "مرحباً، لقد تم إعداد جدول الدروس الجديد لهذا الأسبوع. يرجى مراجعته والتأكد من توافقك مع المواعيد المحددة.",
      timestamp: "2024-01-20T09:30:00",
      status: "read",
      priority: "high"
    },
    {
      id: "2",
      senderId: "teacher1",
      senderName: "الشيخ الهادي تميمي",
      senderRole: "teacher",
      recipientId: "student1",
      recipientName: "أحمد محمد",
      recipientRole: "student",
      subject: "ملاحظات على الواجب",
      content: "أهلاً أحمد، لقد استلمت واجبك وأود أن أشير إلى بعض النقاط التي تحتاج إلى تحسين...",
      timestamp: "2024-01-20T14:15:00",
      status: "delivered",
      priority: "medium"
    }
  ]);

  // User role simulation
  const currentUserRole = 'admin'; // Change to 'teacher' or 'student' for testing
  const currentUserId = 'admin1';

  // Handlers
  const handleStartLiveStream = (streamId: string) => {
    setIsLiveStreaming(true);
    setSelectedStream(streamId);
    // In a real app, this would connect to the live streaming service
    console.log(`Starting live stream ${streamId}`);
  };

  const handleStopLiveStream = () => {
    setIsLiveStreaming(false);
    setSelectedStream(null);
    // In a real app, this would disconnect from the live streaming service
    console.log("Stopping live stream");
  };

  const handleJoinLiveStream = (streamId: string) => {
    setIsLiveStreaming(true);
    setSelectedStream(streamId);
    // In a real app, this would connect to the live streaming service
    console.log(`Joining live stream ${streamId}`);
  };

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;
    
    const message = {
      id: Date.now().toString(),
      sender: "student",
      senderName: "أحمد محمد",
      message: newMessage,
      timestamp: new Date().toISOString(),
      likes: 0
    };

    setChatMessages([...chatMessages, message]);
    setNewMessage("");
  };

  const handleToggleAudio = () => {
    setAudioEnabled(!audioEnabled);
  };

  const handleToggleVideo = () => {
    setVideoEnabled(!videoEnabled);
  };

  const handleToggleScreenShare = () => {
    setScreenSharing(!screenSharing);
  };

  const handlePlayRecording = (lessonId: string) => {
    // In a real app, this would play the recorded lesson
    console.log(`Playing recording ${lessonId}`);
  };

  const handleDownloadRecording = (lessonId: string) => {
    // In a real app, this would download the recorded lesson
    console.log(`Downloading recording ${lessonId}`);
  };

  const handleChangeSubject = (subjectId: string) => {
    // In a real app, this would change the current subject
    console.log(`Changing to subject ${subjectId}`);
  };

  const handleTeacherToStudentMessage = (studentId: string) => {
    setShowComposeModal(true);
    // Pre-fill message to specific student
    console.log(`Sending message to student ${studentId}`);
  };

  const getRoleUsers = () => {
    if (currentUserRole === 'admin') {
      return [
        { id: "teacher1", name: "الشيخ الهادي تميمي", role: "teacher" },
        { id: "teacher2", name: "الشيخ عبد المنعم بشر", role: "teacher" },
        { id: "student1", name: "أحمد محمد", role: "student" },
        { id: "student2", name: "فاطمة علي", role: "student" }
      ];
    } else if (currentUserRole === 'teacher') {
      return [
        { id: "admin1", name: "المشرف العام", role: "admin" },
        { id: "student1", name: "أحمد محمد", role: "student" },
        { id: "student2", name: "فاطمة علي", role: "student" }
      ];
    } else {
      return [
        { id: "admin1", name: "المشرف العام", role: "admin" },
        { id: "teacher1", name: "الشيخ الهادي تميمي", role: "teacher" },
        { id: "teacher2", name: "الشيخ عبد المنعم بشر", role: "teacher" }
      ];
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-green-50" dir="rtl">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-emerald-800">
                {currentUserRole === 'admin' ? 'نظام الإدارة الموحد' : 
                 currentUserRole === 'teacher' ? 'منصة المعلم التعليمية' : 'بوابة الطالب التفاعلية'}
              </h1>
              <p className="text-emerald-600">
                {currentUserRole === 'admin' ? 'إدارة العلاقات والتواصل المؤسسي' :
                 currentUserRole === 'teacher' ? 'التواصل مع الطلاب والإدارة' :
                 'التواصل مع المعلمين والإدارة'}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="secondary" className="bg-emerald-100 text-emerald-800">
                <Bell className="h-3 w-3 ml-1" />
                {liveStreams.filter(s => s.status === 'live').length} بث مباشر
              </Badge>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Video className="h-4 w-4 ml-2" />
                  البث المباشر
                </Button>
                <Button variant="outline" size="sm">
                  <BookOpen className="h-4 w-4 ml-2" />
                  الدروس المسجلة
                </Button>
                <Button variant="outline" size="sm">
                  <Users className="h-4 w-4 ml-2" />
                  تغيير المادة
                </Button>
                <Button variant="outline" size="sm" onClick={() => setShowComposeModal(true)}>
                  <Send className="h-4 w-4 ml-2" />
                  رسالة للمعلم
                </Button>
                <Button variant="outline" size="sm">
                  <Settings className="h-4 w-4 ml-2" />
                  الإعدادات
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-6 mb-8">
            <TabsTrigger value="dashboard">
              <Monitor className="h-4 w-4 ml-2" />
              لوحة التحكم
            </TabsTrigger>
            <TabsTrigger value="live">
              <Video className="h-4 w-4 ml-2" />
              البث المباشر
            </TabsTrigger>
            <TabsTrigger value="recorded">
              <Play className="h-4 w-4 ml-2" />
              الدروس المسجلة
            </TabsTrigger>
            <TabsTrigger value="subjects">
              <BookOpen className="h-4 w-4 ml-2" />
              المواد
            </TabsTrigger>
            <TabsTrigger value="messages">
              <MessageSquare className="h-4 w-4 ml-2" />
              المراسلات
            </TabsTrigger>
            <TabsTrigger value="analytics">
              <BarChart3 className="h-4 w-4 ml-2" />
              التحليلات
            </TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">البث المباشر النشط</CardTitle>
                  <Video className="h-4 w-4 text-emerald-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {liveStreams.filter(s => s.status === 'live').length}
                  </div>
                  <p className="text-xs text-muted-foreground">جلسة نشطة الآن</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">الدروس المسجلة</CardTitle>
                  <Play className="h-4 w-4 text-emerald-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{recordedLessons.length}</div>
                  <p className="text-xs text-muted-foreground">درس متاح للعرض</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">المواضيع النشطة</CardTitle>
                  <BookOpen className="h-4 w-4 text-emerald-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{subjects.filter(s => s.status === 'active').length}</div>
                  <p className="text-xs text-muted-foreground">مادة نشطة</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">المراسلات</CardTitle>
                  <MessageSquare className="h-4 w-4 text-emerald-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{messages.length}</div>
                  <p className="text-xs text-muted-foreground">رسالة جديدة</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>البث المباشر النشط</CardTitle>
                </CardHeader>
                <CardContent>
                  {liveStreams.filter(s => s.status === 'live').length > 0 ? (
                    <div className="space-y-4">
                      {liveStreams.filter(s => s.status === 'live').map(stream => (
                        <div key={stream.id} className="p-4 border rounded-lg bg-emerald-50">
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="font-semibold text-emerald-800">{stream.title}</h3>
                            <Badge variant="default" className="bg-red-500">مباشر</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-3">{stream.description}</p>
                          <div className="flex justify-between items-center text-sm">
                            <span><strong>المعلم:</strong> {stream.teacherName}</span>
                            <span><Users className="h-4 w-4 inline ml-1" /> {stream.participants.length} متواجد</span>
                          </div>
                          <div className="flex gap-2 mt-3">
                            <Button 
                              className="flex-1" 
                              onClick={() => handleJoinLiveStream(stream.id)}
                            >
                              <Video className="h-4 w-4 ml-2" />
                              الانضمام للبث
                            </Button>
                            <Button variant="outline" size="sm">
                              <Share2 className="h-4 w-4 ml-1" />
                              مشاركة
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <Video className="h-12 w-12 mx-auto mb-3 text-emerald-300" />
                      <p>لا يوجد بث مباشر حالياً</p>
                      <p className="text-sm">تحقق من الجداول للبث المباشر القادم</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>المواد النشطة</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {subjects.filter(s => s.status === 'active').slice(0, 3).map(subject => (
                      <div key={subject.id} className="p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-semibold">{subject.name}</h4>
                          <Badge variant="outline">{subject.code}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">
                          <strong>المعلم:</strong> {subject.teacherName}
                        </p>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">
                            <Users className="h-4 w-4 inline ml-1" /> {subject.studentsCount} طالب
                          </span>
                          <Button size="sm" variant="outline" onClick={() => handleChangeSubject(subject.id)}>
                            <BookOpen className="h-3 w-3 ml-1" />
                            تغيير
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Live Stream Tab */}
          <TabsContent value="live" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-emerald-800">البث المباشر</h2>
              {isLiveStreaming && (
                <Button variant="destructive" onClick={handleStopLiveStream}>
                  <Square className="h-4 w-4 ml-2" />
                  إيقاف البث
                </Button>
              )}
            </div>

            {!isLiveStreaming ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {liveStreams.map(stream => (
                  <Card key={stream.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <CardTitle className="text-lg">{stream.title}</CardTitle>
                      <Badge variant={stream.status === 'live' ? 'default' : 'secondary'}>
                        {stream.status === 'live' ? 'مباشر الآن' : 
                         stream.status === 'scheduled' ? 'مجدول' : 'منتهي'}
                      </Badge>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-3">{stream.description}</p>
                      
                      <div className="space-y-2 text-sm mb-4">
                        <p><strong>المعلم:</strong> {stream.teacherName}</p>
                        <p><strong>المادة:</strong> {stream.subject}</p>
                        <p><Clock className="h-4 w-4 inline ml-1" /> {new Date(stream.startTime).toLocaleString('ar-SA')}</p>
                        <p><Users className="h-4 w-4 inline ml-1" /> {stream.participants.length} متواجد</p>
                      </div>

                      <div className="flex gap-2">
                        {stream.status === 'live' && (
                          <Button className="flex-1" onClick={() => handleJoinLiveStream(stream.id)}>
                            <Video className="h-4 w-4 ml-2" />
                            الانضمام للبث
                          </Button>
                        )}
                        {stream.status === 'scheduled' && (
                          <Button variant="outline" className="flex-1" disabled>
                            <Calendar className="h-4 w-4 ml-2" />
                            مجدول
                          </Button>
                        )}
                        {stream.recordingAvailable && (
                          <Button variant="outline">
                            <Play className="h-4 w-4 ml-2" />
                            العرض المسجل
                          </Button>
                        )}
                        <Button variant="outline" size="sm">
                          <Share2 className="h-4 w-4 ml-1" />
                          مشاركة
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Live Video Player */}
                <div className="lg:col-span-2">
                  <Card>
                    <CardHeader>
                      <CardTitle>البث المباشر - السيرة النبوية</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="relative bg-black rounded-lg overflow-hidden aspect-video mb-4">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-white text-center">
                            <Video className="h-16 w-16 mx-auto mb-2 animate-pulse" />
                            <p>جارٍ تشغيل البث المباشر...</p>
                          </div>
                        </div>
                        
                        {/* Video Controls */}
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <Button 
                                size="sm" 
                                variant="secondary" 
                                onClick={handleToggleAudio}
                              >
                                {audioEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                              </Button>
                              <Button 
                                size="sm" 
                                variant="secondary" 
                                onClick={handleToggleVideo}
                              >
                                {videoEnabled ? <Camera className="h-4 w-4" /> : <CameraOff className="h-4 w-4" />}
                              </Button>
                              <Button 
                                size="sm" 
                                variant="secondary" 
                                onClick={handleToggleScreenShare}
                              >
                                {screenSharing ? <ScreenShareOff className="h-4 w-4" /> : <ScreenShare className="h-4 w-4" />}
                              </Button>
                              <Button size="sm" variant="secondary">
                                <Maximize className="h-4 w-4" />
                              </Button>
                            </div>
                            
                            <div className="flex items-center gap-2 text-white text-sm">
                              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                              <span>مباشر</span>
                              <span>•</span>
                              <span>{liveStreams.find(s => s.id === selectedStream)?.participants.length || 0} متواجد</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold">الدكتور محمد الصالحي</h3>
                          <p className="text-sm text-muted-foreground">السيرة النبوية - الحلقة 1</p>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Share2 className="h-4 w-4 ml-1" />
                            مشاركة
                          </Button>
                          <Button variant="outline" size="sm">
                            <Heart className="h-4 w-4 ml-1" />
                            أعجبني
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Chat Panel */}
                <div className="lg:col-span-1">
                  <Card className="h-full flex flex-col">
                    <CardHeader>
                      <CardTitle>المحادثة</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col">
                      <div className="flex-1 overflow-y-auto space-y-3 mb-4">
                        {chatMessages.map((message, index) => (
                          <div key={index} className="p-3 rounded-lg bg-emerald-100 ml-4">
                            <div className="flex justify-between items-start mb-1">
                              <span className="text-sm font-medium text-emerald-800">
                                {message.senderName}
                              </span>
                              <span className="text-xs text-muted-foreground">
                                {new Date(message.timestamp).toLocaleTimeString('ar-SA', {hour: '2-digit', minute:'2-digit'})}
                              </span>
                            </div>
                            <p className="text-sm">{message.message}</p>
                            <Button 
                              size="sm" 
                              variant="ghost" 
                              className="p-1 h-auto mt-1"
                            >
                              <ThumbsUp className="h-3 w-3 ml-1" />
                              {message.likes > 0 && message.likes}
                            </Button>
                          </div>
                        ))}
                      </div>
                      
                      <div className="flex gap-2">
                        <Input 
                          value={newMessage}
                          onChange={(e) => setNewMessage(e.target.value)}
                          placeholder="اكتب رسالتك..."
                          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                        />
                        <Button onClick={handleSendMessage} disabled={!newMessage.trim()}>
                          <Send className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}
          </TabsContent>

          {/* Recorded Lessons Tab */}
          <TabsContent value="recorded" className="space-y-6">
            <h2 className="text-2xl font-bold text-emerald-800">الدروس المسجلة</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recordedLessons.map(lesson => (
                <Card key={lesson.id} className="hover:shadow-lg transition-shadow">
                  <div className="relative">
                    <div className="aspect-video bg-gradient-to-br from-emerald-400 to-green-600 rounded-t-lg flex items-center justify-center">
                      <Play className="h-12 w-12 text-white opacity-80" />
                    </div>
                    <Badge className="absolute top-2 right-2" variant="secondary">
                      {lesson.duration}
                    </Badge>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      className="absolute top-2 left-2"
                    >
                      <Bookmark className={`h-4 w-4 ${lesson.bookmarked ? 'fill-current text-yellow-500' : ''}`} />
                    </Button>
                  </div>
                  
                  <CardHeader>
                    <CardTitle className="text-lg">{lesson.title}</CardTitle>
                    <Badge variant="outline">{lesson.subject}</Badge>
                  </CardHeader>
                  
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">{lesson.description}</p>
                    
                    <div className="space-y-2 text-sm mb-4">
                      <p><strong>المعلم:</strong> {lesson.teacherName}</p>
                      <p><strong>تاريخ التسجيل:</strong> {new Date(lesson.dateRecorded).toLocaleDateString('ar-SA')}</p>
                      <div className="flex items-center gap-4">
                        <span><Users className="h-4 w-4 inline ml-1" /> {lesson.views} مشاهدة</span>
                        <span><ThumbsUp className="h-4 w-4 inline ml-1" /> {lesson.likes} إعجاب</span>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button className="flex-1" onClick={() => handlePlayRecording(lesson.id)}>
                        <Play className="h-4 w-4 ml-2" />
                        مشاهدة
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleDownloadRecording(lesson.id)}
                      >
                        <Download className="h-4 w-4 ml-1" />
                        تنزيل
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Subjects Tab */}
          <TabsContent value="subjects" className="space-y-6">
            <h2 className="text-2xl font-bold text-emerald-800">إدارة المواد</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {subjects.map(subject => (
                <Card key={subject.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="flex justify-between items-start">
                      <span>{subject.name}</span>
                      <Badge variant={subject.status === 'active' ? 'default' : 'secondary'}>
                        {subject.status === 'active' ? 'نشط' : 'غير نشط'}
                      </Badge>
                    </CardTitle>
                    <Badge variant="outline">{subject.code}</Badge>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm mb-4">
                      <p><strong>المعلم:</strong> {subject.teacherName}</p>
                      <p><strong>عدد الطلاب:</strong> {subject.studentsCount} طالب</p>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button className="flex-1" onClick={() => handleChangeSubject(subject.id)}>
                        <BookOpen className="h-4 w-4 ml-2" />
                        تغيير المادة
                      </Button>
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4 ml-1" />
                        تعديل
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Messages Tab */}
          <TabsContent value="messages" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-emerald-800">المراسلات</h2>
              <Button onClick={() => setShowComposeModal(true)}>
                <Send className="h-4 w-4 ml-2" />
                رسالة جديدة
              </Button>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>الرسائل الحديثة</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {messages.map(message => (
                        <div key={message.id} className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="font-semibold">{message.subject}</h3>
                            <Badge variant={message.priority === 'high' ? 'destructive' : message.priority === 'medium' ? 'default' : 'secondary'}>
                              {message.priority === 'high' ? 'عاجل' : message.priority === 'medium' ? 'متوسط' : 'عادي'}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">
                            <strong>من:</strong> {message.senderName} | 
                            <strong> إلى:</strong> {message.recipientName}
                          </p>
                          <p className="text-sm">{message.content.substring(0, 100)}...</p>
                          <div className="flex justify-between items-center mt-2">
                            <span className="text-xs text-muted-foreground">
                              {new Date(message.timestamp).toLocaleString('ar-SA')}
                            </span>
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline">
                                <Reply className="h-3 w-3 ml-1" />
                                رد
                              </Button>
                              <Button size="sm" variant="outline">
                                <Eye className="h-3 w-3 ml-1" />
                                عرض
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              <div>
                <Card>
                  <CardHeader>
                    <CardTitle>جهات الاتصال</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {getRoleUsers().map(user => (
                        <div key={user.id} className="p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className="font-medium">{user.name}</h4>
                              <p className="text-sm text-muted-foreground capitalize">
                                {user.role === 'admin' ? 'إدارة' : user.role === 'teacher' ? 'معلم' : 'طالب'}
                              </p>
                            </div>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => handleTeacherToStudentMessage(user.id)}
                            >
                              <Send className="h-3 w-3 ml-1" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <h2 className="text-2xl font-bold text-emerald-800">التحليلات</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>إحصائيات الاستخدام</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span>إجمالي البث المباشر</span>
                      <Badge>{liveStreams.length}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>البث النشط</span>
                      <Badge variant="default">{liveStreams.filter(s => s.status === 'live').length}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>الدروس المسجلة</span>
                      <Badge variant="outline">{recordedLessons.length}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>المواضيع النشطة</span>
                      <Badge variant="secondary">{subjects.filter(s => s.status === 'active').length}</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>أداء النظام</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-emerald-50 rounded-lg">
                      <h4 className="font-semibold text-emerald-800 mb-2">نسبة المشاركة</h4>
                      <div className="flex items-center">
                        <div className="w-full bg-gray-200 rounded-full h-2.5 ml-2">
                          <div className="bg-emerald-600 h-2.5 rounded-full" style={{ width: '78%' }}></div>
                        </div>
                        <span>78%</span>
                      </div>
                    </div>
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <h4 className="font-semibold text-blue-800 mb-2">متوسط المشاهدة</h4>
                      <p className="text-2xl font-bold text-blue-600">45 دقيقة</p>
                    </div>
                    <div className="p-4 bg-purple-50 rounded-lg">
                      <h4 className="font-semibold text-purple-800 mb-2">التفاعل</h4>
                      <p className="text-2xl font-bold text-purple-600">85%</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Compose Message Modal */}
      {showComposeModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">إرسال رسالة جديدة</h3>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => setShowComposeModal(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">المستلم</label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="اختر المستلم" />
                  </SelectTrigger>
                  <SelectContent>
                    {getRoleUsers().map(user => (
                      <SelectItem key={user.id} value={user.id}>
                        <div className="flex items-center gap-2">
                          <span className={`w-2 h-2 rounded-full ${
                            user.role === 'admin' ? 'bg-purple-500' :
                            user.role === 'teacher' ? 'bg-blue-500' : 'bg-green-500'
                          }`}></span>
                          {user.name} ({user.role === 'admin' ? 'إدارة' : user.role === 'teacher' ? 'معلم' : 'طالب'})
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">الموضوع</label>
                <Input placeholder="أدخل موضوع الرسالة" />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">المحتوى</label>
                <Textarea placeholder="اكتب محتوى الرسالة" rows={6} />
              </div>
              
              <div className="flex justify-end gap-3 pt-4">
                <Button 
                  variant="outline" 
                  onClick={() => setShowComposeModal(false)}
                >
                  إلغاء
                </Button>
                <Button>
                  <Send className="h-4 w-4 ml-2" />
                  إرسال الرسالة
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UnifiedEducationalSystem;