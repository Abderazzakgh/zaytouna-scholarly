import React, { useState, useEffect } from 'react';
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
import { useLocation, useNavigate } from "react-router-dom";
import { supabase } from '@/lib/supabaseClient';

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
  room_id: string; // New field for Jitsi room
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

// Jitsi Meeting Component
const JitsiMeeting: React.FC<{ roomId: string; displayName: string; role: string }> = ({
  roomId,
  displayName,
  role
}) => {
  const [jitsiApi, setJitsiApi] = useState<any>(null);
  const [meetingReady, setMeetingReady] = useState(false);

  useEffect(() => {
    // Dynamically load Jitsi script
    const script = document.createElement('script');
    script.src = 'https://meet.jit.si/external_api.js';
    script.async = true;
    script.onload = () => {
      // Initialize Jitsi meeting
      const domain = 'meet.jit.si';
      const options = {
        roomName: roomId,
        width: '100%',
        height: '100%',
        parentNode: document.getElementById('jitsi-container'),
        userInfo: {
          displayName: displayName
        },
        configOverwrite: {
          startWithAudioMuted: role === 'student',
          startWithVideoMuted: role === 'student',
        },
        interfaceConfigOverwrite: {
          filmStripOnly: false,
          disableThirdPartyRequests: true,
        }
      };

      // @ts-ignore
      const api = new window.JitsiMeetExternalAPI(domain, options);
      setJitsiApi(api);
      setMeetingReady(true);

      // Cleanup function
      return () => {
        if (api) {
          api.dispose();
        }
      };
    };

    document.head.appendChild(script);

    // Cleanup script on unmount
    return () => {
      document.head.removeChild(script);
    };
  }, [roomId, displayName, role]);

  return (
    <div id="jitsi-container" className="w-full h-full bg-black rounded-lg overflow-hidden">
      {!meetingReady && (
        <div className="w-full h-full flex items-center justify-center bg-black text-white">
          <div className="text-center">
            <Video className="h-12 w-12 mx-auto mb-4 animate-pulse" />
            <p>جارٍ تحميل البث المباشر...</p>
          </div>
        </div>
      )}
    </div>
  );
};

const LiveBroadcastSystem = () => {
  const { user: authUser, loading: authLoading, signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isLiveStreaming, setIsLiveStreaming] = useState(false);
  const [selectedStream, setSelectedStream] = useState<string | null>(null);
  const [chatMessages, setChatMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [videoEnabled, setVideoEnabled] = useState(false);
  const [screenSharing, setScreenSharing] = useState(false);
  const [showComposeModal, setShowComposeModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: '', password: '', role: 'student' });

  // استخدام المستخدم من localStorage إذا لم يكن متاحًا من auth hook
  const user = authUser || (() => {
    const storedUserStr = localStorage.getItem('user_session');
    if (storedUserStr) {
      try {
        return JSON.parse(storedUserStr);
      } catch (e) {
        console.error('Error parsing user session:', e);
      }
    }

    // Fallback to standard localStorage keys
    const storedUserId = localStorage.getItem('user_id');
    const storedRole = localStorage.getItem('user_role');
    if (storedUserId) {
      return {
        id: storedUserId,
        email: localStorage.getItem('user_email') || '',
        user_metadata: { role: storedRole || 'student' }
      };
    }
    return null;
  })();

  // دالة لتسجيل المستخدم في localStorage
  const setUserSession = (userData: any) => {
    localStorage.setItem('user_session', JSON.stringify(userData));
  };

  // State for live streams
  const [liveStreams, setLiveStreams] = useState<LiveStream[]>([]);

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

  const [messages, setMessages] = useState<Message[]>([]);

  // Fetch live streams from Supabase on initial load
  useEffect(() => {
    const fetchLiveStreams = async () => {
      try {
        const { data, error } = await supabase
          .from('live_streams')
          .select('*')
          .order('start_time', { ascending: false });

        if (error) throw error;

        if (data) {
          // Update state with real data from Supabase
          setLiveStreams(data.map(stream => ({
            id: stream.id,
            title: stream.title,
            description: stream.description || '',
            subject: stream.subject || '',
            teacherId: stream.teacher_id || '',
            teacherName: stream.teacher_name || 'معلم غير معروف',
            startTime: stream.start_time || new Date().toISOString(),
            endTime: stream.end_time || new Date(Date.now() + 60 * 60 * 1000).toISOString(), // 1 hour later
            participants: stream.participants || [],
            status: stream.status || 'scheduled',
            recordingAvailable: stream.recording_available || false,
            chatEnabled: stream.chat_enabled || true,
            room_id: stream.room_id || 'default-room'
          })));
        }
      } catch (err) {
        console.error('Error fetching live streams:', err);
        // Keep existing mock data as fallback if Supabase is not available
      }
    };

    fetchLiveStreams();
  }, []);

  // Subscribe to Supabase Realtime for live stream updates
  useEffect(() => {
    const channel = supabase
      .channel('live-stream-changes')
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'live_streams',
        },
        (payload) => {
          console.log('Live stream updated:', payload);
          // Update local state when Supabase record changes
          setLiveStreams(prevStreams =>
            prevStreams.map(stream =>
              stream.id === payload.new.id
                ? { ...stream, status: payload.new.status }
                : stream
            )
          );
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  // User role simulation with proper typing
  const currentUserRole = (user?.user_metadata?.role as 'admin' | 'teacher' | 'student') ||
    (localStorage.getItem('user_role') as 'admin' | 'teacher' | 'student') ||
    'student';
  const currentUserId = user?.id || 'student1';

  // Handlers
  const handleStartLiveStream = async (streamId: string) => {
    setLoading(true);
    setError(null);

    try {
      // Check if user is authenticated
      if (!user) {
        setShowLoginModal(true);
        throw new Error('يجب تسجيل الدخول لبدء البث المباشر');
      }

      // Check if user is a teacher
      if (currentUserRole !== 'teacher' && currentUserRole !== 'admin') {
        throw new Error('فقط المعلمون والإداريون يمكنهم بدء البث المباشر');
      }

      // Update the lesson status to "live" in Supabase
      const { error } = await supabase
        .from('live_streams')
        .update({
          status: 'live',
          teacher_id: user.id,
          teacher_name: typeof user.user_metadata?.name === 'string' ? user.user_metadata.name : 'معلم غير معروف'
        })
        .eq('id', streamId);

      if (error) throw error;

      // Update local state to reflect the change from Supabase
      setLiveStreams(prevStreams =>
        prevStreams.map(stream =>
          stream.id === streamId
            ? { ...stream, status: 'live' }
            : stream
        )
      );

      // Set the stream as selected and start streaming
      setIsLiveStreaming(true);
      setSelectedStream(streamId);
      console.log(`Started live stream ${streamId}`);
    } catch (err: any) {
      console.error('Error starting live stream:', err);
      if (err.message !== 'يجب تسجيل الدخول لبدء البث المباشر') {
        setError(err.message || 'حدث خطأ أثناء بدء البث المباشر');
        // Show error to user
        alert(`خطأ: ${err.message || 'حدث خطأ أثناء بدء البث المباشر'}`);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleStopLiveStream = async () => {
    if (!selectedStream) return;

    setLoading(true);
    setError(null);

    try {
      // Check if user is authenticated
      if (!user) {
        throw new Error('يجب تسجيل الدخول لإنهاء البث المباشر');
      }

      // Update the lesson status to "ended" in Supabase
      const { error } = await supabase
        .from('live_streams')
        .update({ status: 'ended' })
        .eq('id', selectedStream);

      if (error) throw error;

      // Update local state
      setLiveStreams(prevStreams =>
        prevStreams.map(stream =>
          stream.id === selectedStream
            ? { ...stream, status: 'ended' }
            : stream
        )
      );

      // Stop the streaming session
      setIsLiveStreaming(false);
      setSelectedStream(null);
      console.log("Stopped live stream");
    } catch (err: any) {
      console.error('Error stopping live stream:', err);
      setError(err.message || 'حدث خطأ أثناء إنهاء البث المباشر');
      // Show error to user
      alert(`خطأ: ${err.message || 'حدث خطأ أثناء إنهاء البث المباشر'}`);
    } finally {
      setLoading(false);
    }
  };

  const handleJoinLiveStream = (streamId: string) => {
    const stream = liveStreams.find(s => s.id === streamId);
    if (stream && stream.status === 'live') {
      setIsLiveStreaming(true);
      setSelectedStream(streamId);
      console.log(`Joining live stream ${streamId} with room ${stream.room_id}`);
    }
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

  // Handle incoming state from navigation (e.g., from Dashboard)
  useEffect(() => {
    if (location.state) {
      const state = location.state as any;
      if (state.tab) {
        setActiveTab(state.tab);
      }
      if (state.streamId) {
        if (state.action === 'start') {
          handleStartLiveStream(state.streamId);
          setActiveTab('live');
        } else if (state.action === 'stop') {
          handleStopLiveStream();
          setActiveTab('live');
        } else {
          setSelectedStream(state.streamId);
          if (state.action === 'join') {
            handleJoinLiveStream(state.streamId);
          }
        }
      }

      // Clear state to prevent re-triggering on refresh
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location.state, navigate, location.pathname]);

  return (
    <div className="min-h-screen bg-[#f8fafc] p-8 lg:p-12 font-arabic" dir="rtl">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header Section - The Pedagogical Cinematheque */}
        <div className="relative overflow-hidden rounded-[3rem] bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-primary p-12 lg:p-20 shadow-2xl group transition-all duration-700 hover:shadow-primary/20">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 mix-blend-overlay" />
          <div className="absolute -top-24 -right-24 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] group-hover:bg-primary/30 transition-all duration-700" />
          <div className="absolute -bottom-24 -left-24 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[100px]" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-12 text-right">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-primary-light text-xs font-bold tracking-widest uppercase mb-2">
                <div className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                استوديو البث الحي والتعليم التفاعلي
              </div>
              <h1 className="text-5xl lg:text-7xl font-black text-white font-arabic-display tracking-tight leading-tight">
                منصة <span className="text-primary-light">البث</span> المباشر
              </h1>
              <p className="text-blue-100/70 text-lg lg:text-2xl font-arabic max-w-4xl leading-relaxed">
                تواصل مباشر مع العلماء والمدرسين، حضور المحاضرات التفاعلية، والوصول إلى كنوز المعرفة المسجلة بأعلى جودة تقنية.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              {!user && (
                <Button
                  onClick={() => setShowLoginModal(true)}
                  className="bg-white hover:bg-white/90 text-[#0f172a] font-arabic-display text-xl px-10 py-8 rounded-[2rem] shadow-2xl hover:scale-105 transition-all duration-500"
                >
                  <LogIn className="h-6 w-6 ml-3" />
                  دخول المنصة
                </Button>
              )}
              {user && (
                <Button
                  onClick={signOut}
                  variant="outline"
                  className="border-white/20 text-white hover:bg-white/10 font-arabic-display text-xl px-10 py-8 rounded-[2rem]"
                >
                  <LogOut className="h-6 w-6 ml-3" />
                  تسجيل الخروج
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Error message display */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mx-4 my-2">
            <span className="block sm:inline">{error}</span>
            <button
              className="absolute top-0 bottom-0 right-0 px-4 py-3"
              onClick={() => setError(null)}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        <div className="container mx-auto px-4 py-8">
          {/* Statistics Section - Broadcast Insights */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { label: 'بث مباشر الآن', value: liveStreams.filter(s => s.status === 'live').length, icon: Video, color: 'red' },
              { label: 'حصيلة المسجلات', value: recordedLessons.length, icon: Play, color: 'blue' },
              { label: 'المواد الفعالة', value: subjects.filter(s => s.status === 'active').length, icon: BookOpen, color: 'emerald' },
              { label: 'الرسائل الواردة', value: messages.length, icon: MessageSquare, color: 'purple' }
            ].map((stat, idx) => (
              <Card key={idx} className="relative overflow-hidden border-0 bg-white shadow-xl rounded-[2.5rem] hover:-translate-y-2 transition-all duration-500 group">
                <div className={`absolute inset-0 bg-gradient-to-br from-${stat.color}-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity`} />
                <CardContent className="p-10 flex flex-col items-center text-center space-y-4">
                  <div className={`p-5 bg-${stat.color}-50 rounded-3xl text-${stat.color}-600 group-hover:scale-110 transition-transform duration-500`}>
                    <stat.icon className={`h-8 w-8 ${stat.label === 'بث مباشر الآن' && stat.value > 0 ? 'animate-pulse' : ''}`} />
                  </div>
                  <div className="space-y-1">
                    <p className="text-4xl font-black text-slate-800 font-arabic-display">{stat.value}</p>
                    <p className="text-xs font-bold text-slate-400 font-arabic uppercase tracking-widest">{stat.label}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full space-y-12">
            <TabsList className="inline-flex h-20 bg-white/70 backdrop-blur-xl p-2 rounded-[2rem] shadow-xl border border-white/50">
              {[
                { id: 'dashboard', label: 'القيادة', icon: Monitor },
                { id: 'live', label: 'البث الحي', icon: Video },
                { id: 'recorded', label: 'الأرشيف', icon: Play },
                { id: 'subjects', label: 'المناهج', icon: BookOpen },
                { id: 'messages', label: 'البريد', icon: MessageSquare },
                { id: 'analytics', label: 'البيانات', icon: BarChart3 }
              ].map((tab) => (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  className="rounded-2xl px-8 data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-500 font-arabic font-bold h-full"
                >
                  <tab.icon className="h-5 w-5 ml-2" />
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsContent value="dashboard" className="space-y-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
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
                  <Button variant="destructive" onClick={handleStopLiveStream} disabled={loading}>
                    {loading ? (
                      <>
                        <RotateCcw className="h-4 w-4 ml-2 animate-spin" />
                        جارٍ الإيقاف...
                      </>
                    ) : (
                      <>
                        <Square className="h-4 w-4 ml-2" />
                        إيقاف البث
                      </>
                    )}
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
                          {stream.status === 'scheduled' && currentUserRole === 'teacher' && (
                            <Button
                              className="flex-1"
                              onClick={() => handleStartLiveStream(stream.id)}
                              disabled={loading}
                            >
                              {loading ? (
                                <>
                                  <RotateCcw className="h-4 w-4 ml-2 animate-spin" />
                                  جارٍ البدء...
                                </>
                              ) : (
                                <>
                                  <Video className="h-4 w-4 ml-2" />
                                  بدء البث
                                </>
                              )}
                            </Button>
                          )}
                          {stream.status === 'scheduled' && currentUserRole !== 'teacher' && (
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
                        <CardTitle>البث المباشر - {liveStreams.find(s => s.id === selectedStream)?.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        {selectedStream && (
                          <div className="relative bg-black rounded-lg overflow-hidden aspect-video">
                            <JitsiMeeting
                              roomId={liveStreams.find(s => s.id === selectedStream)?.room_id || ''}
                              displayName={typeof user?.user_metadata?.name === 'string' ? user.user_metadata.name : 'المستخدم'}
                              role={currentUserRole as 'admin' | 'teacher' | 'student'}
                            />
                          </div>
                        )}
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
                                  {new Date(message.timestamp).toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })}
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
                            <span className={`w-2 h-2 rounded-full ${user.role === 'admin' ? 'bg-purple-500' :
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

        {/* Login Modal */}
        {showLoginModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold">تسجيل الدخول</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowLoginModal(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">البريد الإلكتروني</label>
                  <Input
                    placeholder="أدخل بريدك الإلكتروني"
                    value={loginForm.email}
                    onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">كلمة المرور</label>
                  <Input
                    type="password"
                    placeholder="أدخل كلمة المرور"
                    value={loginForm.password}
                    onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">الدور</label>
                  <Select
                    defaultValue="student"
                    onValueChange={(val) => setLoginForm({ ...loginForm, role: val })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="اختر دورك" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="student">طالب</SelectItem>
                      <SelectItem value="teacher">معلم</SelectItem>
                      <SelectItem value="admin">مدير</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex justify-end gap-3 pt-4">
                  <Button
                    variant="outline"
                    onClick={() => setShowLoginModal(false)}
                  >
                    إلغاء
                  </Button>
                  <Button onClick={async () => {
                    const { email, password, role } = loginForm;

                    if (!email || !password) {
                      alert('يرجى إدخال البريد الإلكتروني وكلمة المرور');
                      return;
                    }

                    // محاكاة تسجيل الدخول - في تطبيق حقيقي، ستتصل بـ Supabase
                    try {
                      // في تطبيق حقيقي، ستستخدم:
                      // const { data, error } = await supabase.auth.signInWithPassword({ email, password });
                      // if (error) throw error;

                      // لغرض الت demonstration، ننشئ مستخدم وهمي
                      const mockUser = {
                        id: 'mock-user-id',
                        email: email,
                        user_metadata: {
                          name: email.split('@')[0],
                          role: role
                        }
                      };

                      // تحديث الحالة لتمثيل المستخدم المسجل دخوله
                      // في تطبيق حقيقي، سيتم التعامل مع هذا من خلال useAuth hook
                      setUserSession(mockUser);
                      localStorage.setItem('user_role', role);
                      localStorage.setItem('user_id', mockUser.id);
                      localStorage.setItem('user_email', mockUser.email);
                      localStorage.setItem('user_authenticated', 'true');
                      setUserSession(mockUser);

                      setShowLoginModal(false);
                      window.location.reload(); // لتحديث الحالة
                    } catch (error) {
                      alert('خطأ في تسجيل الدخول: ' + (error as Error).message);
                    }
                  }}>
                    تسجيل الدخول
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LiveBroadcastSystem;