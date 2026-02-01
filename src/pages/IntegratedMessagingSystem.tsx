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
  VideoIcon
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

// Define types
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
  replies?: Message[];
}

interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'lesson' | 'schedule' | 'assignment' | 'announcement' | 'system';
  timestamp: string;
  read: boolean;
  actionUrl?: string;
}

interface Assignment {
  id: string;
  studentId: string;
  studentName: string;
  teacherId: string;
  teacherName: string;
  courseId: string;
  courseName: string;
  assignmentDate: string;
  dueDate?: string;
  status: 'assigned' | 'in-progress' | 'submitted' | 'graded';
  grade?: number;
  feedback?: string;
}

const IntegratedMessagingSystem = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("messages");
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState({
    recipientId: "",
    subject: "",
    content: "",
    priority: "medium" as 'low' | 'medium' | 'high'
  });

  // Mock data for demonstration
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
    },
    {
      id: "3",
      senderId: "student1",
      senderName: "أحمد محمد",
      senderRole: "student",
      recipientId: "teacher1",
      recipientName: "الشيخ الهادي تميمي",
      recipientRole: "teacher",
      subject: "استفسار حول الدرس",
      content: "السلام عليكم أستاذي، لدي استفسار حول الجزء الأخير من الدرس الذي شرحناه أمس...",
      timestamp: "2024-01-20T16:45:00",
      status: "sent",
      priority: "low"
    }
  ]);

  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      userId: "student1",
      title: "درس جديد مجدول",
      message: "تم جدولة درس جديد في علوم القرآن غداً الساعة 10 صباحاً",
      type: "lesson",
      timestamp: "2024-01-20T08:00:00",
      read: false,
      actionUrl: "/student-dashboard/schedule"
    },
    {
      id: "2",
      userId: "teacher1",
      title: "مراجعة الجدول",
      message: "يرجى مراجعة جدول الدروس المحدث وإعلام الإدارة بأي تعديلات",
      type: "schedule",
      timestamp: "2024-01-20T09:00:00",
      read: true
    }
  ]);

  const [assignments, setAssignments] = useState<Assignment[]>([
    {
      id: "1",
      studentId: "student1",
      studentName: "أحمد محمد",
      teacherId: "teacher1",
      teacherName: "الشيخ الهادي تميمي",
      courseId: "course1",
      courseName: "علوم القرآن",
      assignmentDate: "2024-01-18",
      dueDate: "2024-01-25",
      status: "submitted",
      grade: 85,
      feedback: "عمل جيد، لكن يمكن تحسين التحليل"
    }
  ]);

  // User role simulation (in real app, this would come from auth context)
  const currentUserRole = 'admin'; // Change to 'teacher' or 'student' for testing
  const currentUserId = 'admin1';

  // Filter messages based on current user role
  const getUserMessages = () => {
    if (currentUserRole === 'admin') {
      return messages.filter(msg => msg.senderRole === 'admin' || msg.recipientRole === 'admin');
    } else if (currentUserRole === 'teacher') {
      return messages.filter(msg => msg.senderRole === 'teacher' || msg.recipientRole === 'teacher');
    } else {
      return messages.filter(msg => msg.senderRole === 'student' || msg.recipientRole === 'student');
    }
  };

  const handleSendMessage = () => {
    if (!newMessage.recipientId || !newMessage.subject || !newMessage.content) return;

    const message: Message = {
      id: Date.now().toString(),
      senderId: currentUserId,
      senderName: getCurrentUserName(),
      senderRole: currentUserRole as 'admin' | 'teacher' | 'student',
      recipientId: newMessage.recipientId,
      recipientName: getRecipientName(newMessage.recipientId),
      recipientRole: getRecipientRole(newMessage.recipientId),
      subject: newMessage.subject,
      content: newMessage.content,
      timestamp: new Date().toISOString(),
      status: "sent",
      priority: newMessage.priority
    };

    setMessages([...messages, message]);
    setNewMessage({
      recipientId: "",
      subject: "",
      content: "",
      priority: "medium"
    });
  };

  const getCurrentUserName = () => {
    if (currentUserRole === 'admin') return "المشرف العام";
    if (currentUserRole === 'teacher') return "الشيخ الهادي تميمي";
    return "أحمد محمد";
  };

  const getRecipientName = (recipientId: string) => {
    // In real app, this would fetch from user database
    const recipients: Record<string, string> = {
      "admin1": "المشرف العام",
      "teacher1": "الشيخ الهادي تميمي",
      "teacher2": "الشيخ عبد المنعم بشر",
      "student1": "أحمد محمد",
      "student2": "فاطمة علي"
    };
    return recipients[recipientId] || "مستخدم غير معروف";
  };

  const getRecipientRole = (recipientId: string) => {
    if (recipientId.startsWith('admin')) return 'admin';
    if (recipientId.startsWith('teacher')) return 'teacher';
    return 'student';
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

  const markAsRead = (notificationId: string) => {
    setNotifications(notifications.map(notif => 
      notif.id === notificationId ? {...notif, read: true} : notif
    ));
  };

  const filteredMessages = getUserMessages();

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-green-50" dir="rtl">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-emerald-800">
                {currentUserRole === 'admin' ? 'نظام المراسلات الإداري' : 
                 currentUserRole === 'teacher' ? 'مركز التواصل التعليمي' : 'بوابة الطالب التفاعلية'}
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
                {notifications.filter(n => !n.read).length} تنبيه جديد
              </Badge>
              <Button variant="outline">
                <Settings className="h-4 w-4 ml-2" />
                الإعدادات
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="messages">
              <MessageSquare className="h-4 w-4 ml-2" />
              المراسلات
            </TabsTrigger>
            <TabsTrigger value="notifications">
              <Bell className="h-4 w-4 ml-2" />
              الإشعارات
            </TabsTrigger>
            <TabsTrigger value="assignments">
              <BookOpen className="h-4 w-4 ml-2" />
              الواجبات
            </TabsTrigger>
            <TabsTrigger value="directory">
              <Users className="h-4 w-4 ml-2" />
              دليل المستخدمين
            </TabsTrigger>
          </TabsList>

          {/* Messages Tab */}
          <TabsContent value="messages" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-emerald-800">نظام المراسلات الموحد</h2>
              <Button onClick={() => document.getElementById('compose-message-modal')?.classList.remove('hidden')}>
                <Send className="h-4 w-4 ml-2" />
                رسالة جديدة
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Message List */}
              <div className="lg:col-span-1">
                <Card>
                  <CardHeader>
                    <CardTitle>الرسائل</CardTitle>
                    <div className="flex gap-2">
                      <Input placeholder="بحث في الرسائل..." className="flex-1" />
                      <Button variant="outline" size="sm">
                        <Search className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 max-h-96 overflow-y-auto">
                      {filteredMessages.map(message => (
                        <div 
                          key={message.id}
                          className={`p-3 border rounded-lg cursor-pointer hover:bg-gray-50 ${
                            selectedConversation === message.id ? 'bg-emerald-50 border-emerald-300' : ''
                          }`}
                          onClick={() => setSelectedConversation(message.id)}
                        >
                          <div className="flex justify-between items-start mb-1">
                            <span className={`text-sm font-medium ${
                              message.senderRole === 'admin' ? 'text-purple-600' :
                              message.senderRole === 'teacher' ? 'text-blue-600' : 'text-green-600'
                            }`}>
                              {message.senderName}
                            </span>
                            <Badge variant={message.priority === 'high' ? 'destructive' : message.priority === 'medium' ? 'default' : 'secondary'}>
                              {message.priority === 'high' ? 'عاجل' : message.priority === 'medium' ? 'متوسط' : 'عادي'}
                            </Badge>
                          </div>
                          <h4 className="font-medium text-sm mb-1">{message.subject}</h4>
                          <p className="text-xs text-muted-foreground truncate">
                            {message.content.substring(0, 60)}...
                          </p>
                          <div className="flex justify-between items-center mt-2">
                            <span className="text-xs text-muted-foreground">
                              {new Date(message.timestamp).toLocaleDateString('ar-SA')}
                            </span>
                            <div className="flex items-center gap-1">
                              {message.status === 'read' && <CheckCircle className="h-3 w-3 text-green-500" />}
                              {message.status === 'delivered' && <CheckCircle className="h-3 w-3 text-blue-500" />}
                              {message.status === 'sent' && <AlertCircle className="h-3 w-3 text-gray-400" />}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Message Content */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>تفاصيل الرسالة</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {selectedConversation ? (
                      <div className="space-y-6">
                        {(() => {
                          const message = filteredMessages.find(m => m.id === selectedConversation);
                          if (!message) return null;
                          
                          return (
                            <>
                              <div className="border-b pb-4">
                                <div className="flex justify-between items-start mb-3">
                                  <div>
                                    <h3 className="text-xl font-bold">{message.subject}</h3>
                                    <div className="flex items-center gap-4 mt-2">
                                      <span className="text-sm">
                                        <strong>من:</strong> {message.senderName}
                                      </span>
                                      <span className="text-sm">
                                        <strong>إلى:</strong> {message.recipientName}
                                      </span>
                                      <span className="text-sm text-muted-foreground">
                                        {new Date(message.timestamp).toLocaleString('ar-SA')}
                                      </span>
                                    </div>
                                  </div>
                                  <Badge variant={message.status === 'read' ? 'default' : 'secondary'}>
                                    {message.status === 'read' ? 'مقروءة' : message.status === 'delivered' ? 'تم التسليم' : 'مرسلة'}
                                  </Badge>
                                </div>
                                <div className="prose max-w-none">
                                  <p className="whitespace-pre-wrap">{message.content}</p>
                                </div>
                              </div>
                              
                              <div className="flex gap-3">
                                <Button>
                                  <Reply className="h-4 w-4 ml-2" />
                                  الرد
                                </Button>
                                <Button variant="outline">
                                  <Forward className="h-4 w-4 ml-2" />
                                  إعادة توجيه
                                </Button>
                                <Button variant="outline">
                                  <Archive className="h-4 w-4 ml-2" />
                                  أرشفة
                                </Button>
                              </div>
                            </>
                          );
                        })()}
                      </div>
                    ) : (
                      <div className="text-center py-12 text-muted-foreground">
                        <MessageSquare className="h-12 w-12 mx-auto mb-3 text-emerald-300" />
                        <p>اختر رسالة لعرض تفاصيلها</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Compose Message Modal */}
            <div id="compose-message-modal" className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center hidden z-50">
              <div className="bg-white rounded-lg p-6 w-full max-w-2xl mx-4">
                <h3 className="text-xl font-bold mb-4">إرسال رسالة جديدة</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">المستلم</label>
                    <Select value={newMessage.recipientId} onValueChange={(value) => setNewMessage({...newMessage, recipientId: value})}>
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
                    <label className="block text-sm font-medium mb-2">الأولوية</label>
                    <Select value={newMessage.priority} onValueChange={(value) => setNewMessage({...newMessage, priority: value as any})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">عادي</SelectItem>
                        <SelectItem value="medium">متوسط</SelectItem>
                        <SelectItem value="high">عاجل</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">الموضوع</label>
                    <Input 
                      value={newMessage.subject}
                      onChange={(e) => setNewMessage({...newMessage, subject: e.target.value})}
                      placeholder="أدخل موضوع الرسالة"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">المحتوى</label>
                    <Textarea 
                      value={newMessage.content}
                      onChange={(e) => setNewMessage({...newMessage, content: e.target.value})}
                      placeholder="اكتب محتوى الرسالة"
                      rows={6}
                    />
                  </div>
                </div>
                
                <div className="flex justify-end gap-3 mt-6">
                  <Button 
                    variant="outline" 
                    onClick={() => document.getElementById('compose-message-modal')?.classList.add('hidden')}
                  >
                    إلغاء
                  </Button>
                  <Button onClick={handleSendMessage}>
                    <Send className="h-4 w-4 ml-2" />
                    إرسال الرسالة
                  </Button>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications" className="space-y-6">
            <h2 className="text-2xl font-bold text-emerald-800">مركز الإشعارات</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>الإشعارات الحديثة</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {notifications.map(notification => (
                        <div 
                          key={notification.id}
                          className={`p-4 border rounded-lg hover:bg-gray-50 cursor-pointer ${
                            !notification.read ? 'bg-emerald-50 border-emerald-200' : ''
                          }`}
                          onClick={() => markAsRead(notification.id)}
                        >
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="font-semibold">{notification.title}</h3>
                            <Badge variant={
                              notification.type === 'lesson' ? 'default' :
                              notification.type === 'schedule' ? 'secondary' :
                              notification.type === 'assignment' ? 'outline' : 'destructive'
                            }>
                              {notification.type === 'lesson' ? 'درس' :
                               notification.type === 'schedule' ? 'جدول' :
                               notification.type === 'assignment' ? 'واجب' : 'نظام'}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-3">{notification.message}</p>
                          <div className="flex justify-between items-center">
                            <span className="text-xs text-muted-foreground">
                              {new Date(notification.timestamp).toLocaleString('ar-SA')}
                            </span>
                            {!notification.read && (
                              <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                            )}
                            {notification.actionUrl && (
                              <Button size="sm" variant="outline">
                                <Eye className="h-3 w-3 ml-1" />
                                عرض التفاصيل
                              </Button>
                            )}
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
                    <CardTitle>ملخص الإشعارات</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between">
                        <span>إجمالي الإشعارات</span>
                        <Badge>{notifications.length}</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span>غير مقروءة</span>
                        <Badge variant="destructive">{notifications.filter(n => !n.read).length}</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span>دروس مجدولة</span>
                        <Badge variant="default">{notifications.filter(n => n.type === 'lesson').length}</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span>واجبات</span>
                        <Badge variant="outline">{notifications.filter(n => n.type === 'assignment').length}</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Assignments Tab */}
          <TabsContent value="assignments" className="space-y-6">
            <h2 className="text-2xl font-bold text-emerald-800">إدارة الواجبات</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>الواجبات المعينة</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {assignments.map(assignment => (
                      <div key={assignment.id} className="p-4 border rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-semibold">{assignment.courseName}</h3>
                          <Badge variant={
                            assignment.status === 'submitted' ? 'default' :
                            assignment.status === 'graded' ? 'outline' :
                            assignment.status === 'in-progress' ? 'secondary' : 'destructive'
                          }>
                            {assignment.status === 'submitted' ? 'مُرسل' :
                             assignment.status === 'graded' ? 'مُقيَّم' :
                             assignment.status === 'in-progress' ? 'قيد التنفيذ' : 'مُعيَّن'}
                          </Badge>
                        </div>
                        <div className="space-y-1 text-sm text-muted-foreground">
                          <p><strong>الطالب:</strong> {assignment.studentName}</p>
                          <p><strong>المعلم:</strong> {assignment.teacherName}</p>
                          <p><strong>تاريخ التعيين:</strong> {new Date(assignment.assignmentDate).toLocaleDateString('ar-SA')}</p>
                          {assignment.dueDate && (
                            <p><strong>موعد التسليم:</strong> {new Date(assignment.dueDate).toLocaleDateString('ar-SA')}</p>
                          )}
                          {assignment.grade && (
                            <p><strong>الدرجة:</strong> {assignment.grade}/100</p>
                          )}
                        </div>
                        {assignment.feedback && (
                          <div className="mt-3 p-3 bg-gray-50 rounded">
                            <p className="text-sm"><strong>الملاحظات:</strong> {assignment.feedback}</p>
                          </div>
                        )}
                        <div className="flex gap-2 mt-3">
                          <Button size="sm" variant="outline">
                            <Eye className="h-3 w-3 ml-1" />
                            عرض التفاصيل
                          </Button>
                          <Button size="sm" variant="outline">
                            <Edit className="h-3 w-3 ml-1" />
                            تعديل
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>إحصائيات الواجبات</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-emerald-50 rounded-lg">
                      <h4 className="font-semibold text-emerald-800 mb-2">الواجبات المُرسلة</h4>
                      <p className="text-2xl font-bold text-emerald-600">
                        {assignments.filter(a => a.status === 'submitted').length}
                      </p>
                    </div>
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <h4 className="font-semibold text-blue-800 mb-2">قيد التقييم</h4>
                      <p className="text-2xl font-bold text-blue-600">
                        {assignments.filter(a => a.status === 'in-progress').length}
                      </p>
                    </div>
                    <div className="p-4 bg-purple-50 rounded-lg">
                      <h4 className="font-semibold text-purple-800 mb-2">المُقيَّمة</h4>
                      <p className="text-2xl font-bold text-purple-600">
                        {assignments.filter(a => a.status === 'graded').length}
                      </p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <h4 className="font-semibold text-gray-800 mb-2">المعدل العام</h4>
                      <p className="text-2xl font-bold text-gray-600">
                        {assignments.filter(a => a.grade !== undefined).length > 0 
                          ? Math.round(assignments.filter(a => a.grade !== undefined).reduce((sum, a) => sum + (a.grade || 0), 0) / assignments.filter(a => a.grade !== undefined).length)
                          : 'لا توجد تقييمات'}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Directory Tab */}
          <TabsContent value="directory" className="space-y-6">
            <h2 className="text-2xl font-bold text-emerald-800">دليل المستخدمين</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {getRoleUsers().map(user => (
                <Card key={user.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${
                        user.role === 'admin' ? 'bg-purple-500' :
                        user.role === 'teacher' ? 'bg-blue-500' : 'bg-green-500'
                      }`}></div>
                      {user.name}
                    </CardTitle>
                    <Badge variant={
                      user.role === 'admin' ? 'default' :
                      user.role === 'teacher' ? 'secondary' : 'outline'
                    }>
                      {user.role === 'admin' ? 'إدارة' : user.role === 'teacher' ? 'معلم' : 'طالب'}
                    </Badge>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm">
                        <UserCheck className="h-4 w-4 text-green-500" />
                        <span>نشط الآن</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <MessageSquare className="h-4 w-4 text-blue-500" />
                        <span>آخر تواجد: قبل 5 دقائق</span>
                      </div>
                      <Button className="w-full" onClick={() => {
                        setNewMessage({...newMessage, recipientId: user.id});
                        document.getElementById('compose-message-modal')?.classList.remove('hidden');
                      }}>
                        <Send className="h-4 w-4 ml-2" />
                        إرسال رسالة
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default IntegratedMessagingSystem;