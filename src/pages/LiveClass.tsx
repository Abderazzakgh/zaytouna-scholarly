import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { 
  Video, 
  VideoOff, 
  Mic, 
  MicOff, 
  Monitor, 
  MessageSquare, 
  Users, 
  Hand,
  Settings,
  PhoneOff,
  Send,
  BookOpen,
  Volume2
} from "lucide-react";

const LiveClass = () => {
  const [isVideoOn, setIsVideoOn] = useState(false);
  const [isAudioOn, setIsAudioOn] = useState(true);
  const [isHandRaised, setIsHandRaised] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "الشيخ أحمد النجار",
      message: "أهلاً وسهلاً بكم جميعاً في درس اليوم",
      time: "10:05",
      type: "teacher"
    },
    {
      id: 2,
      sender: "أحمد محمد",
      message: "جزاكم الله خيراً شيخنا",
      time: "10:06",
      type: "student"
    },
    {
      id: 3,
      sender: "فاطمة أحمد",
      message: "هل يمكن تكرار النقطة الأخيرة؟",
      time: "10:08",
      type: "student"
    }
  ]);

  const participants = [
    { name: "الشيخ أحمد النجار", role: "teacher", speaking: true },
    { name: "أحمد محمد", role: "student", speaking: false },
    { name: "فاطمة أحمد", role: "student", speaking: false },
    { name: "محمد علي", role: "student", speaking: false },
    { name: "عائشة سالم", role: "student", speaking: false },
    { name: "يوسف إبراهيم", role: "student", speaking: false }
  ];

  const sendMessage = () => {
    if (message.trim()) {
      setMessages([...messages, {
        id: messages.length + 1,
        sender: "أنت",
        message: message,
        time: new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' }),
        type: "student"
      }]);
      setMessage("");
    }
  };

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {/* رأس الصفحة */}
      <header className="bg-card border-b border-border p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-primary p-2 rounded-lg">
              <BookOpen className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-primary">شرح صحيح البخاري</h1>
              <p className="text-sm text-muted-foreground">الشيخ أحمد النجار</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Badge variant="destructive" className="animate-pulse">
              <div className="w-2 h-2 bg-white rounded-full mr-2"></div>
              مباشر
            </Badge>
            <Badge variant="secondary">
              <Users className="h-3 w-3 mr-1" />
              {participants.length} مشارك
            </Badge>
          </div>
        </div>
      </header>

      <div className="flex h-[calc(100vh-80px)]">
        {/* المنطقة الرئيسية */}
        <div className="flex-1 flex flex-col">
          {/* منطقة الفيديو */}
          <div className="flex-1 bg-black relative">
            {/* فيديو المدرس الرئيسي */}
            <div className="w-full h-full flex items-center justify-center">
              <div className="bg-gradient-primary rounded-lg p-8">
                <div className="text-center text-primary-foreground">
                  <Avatar className="w-24 h-24 mx-auto mb-4">
                    <AvatarFallback className="text-xl">ش.أ</AvatarFallback>
                  </Avatar>
                  <p className="text-lg font-medium">الشيخ أحمد النجار</p>
                  <Badge variant="secondary" className="mt-2">
                    <Volume2 className="h-3 w-3 mr-1" />
                    يتحدث
                  </Badge>
                </div>
              </div>
            </div>

            {/* مشاركة الشاشة */}
            <div className="absolute top-4 left-4">
              <Badge variant="secondary" className="bg-black/50 text-white">
                <Monitor className="h-3 w-3 mr-1" />
                مشاركة الشاشة
              </Badge>
            </div>

            {/* فيديو الطالب الصغير */}
            <div className="absolute bottom-4 right-4 w-32 h-24 bg-card rounded-lg border-2 border-primary overflow-hidden">
              <div className="w-full h-full flex items-center justify-center">
                {isVideoOn ? (
                  <div className="text-center">
                    <Avatar className="w-8 h-8 mx-auto">
                      <AvatarFallback className="text-xs">أنت</AvatarFallback>
                    </Avatar>
                  </div>
                ) : (
                  <div className="text-center text-muted-foreground">
                    <VideoOff className="h-6 w-6 mx-auto mb-1" />
                    <p className="text-xs">الكاميرا مغلقة</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* أدوات التحكم */}
          <div className="bg-card border-t border-border p-4">
            <div className="flex items-center justify-center gap-4">
              <Button
                variant={isAudioOn ? "default" : "destructive"}
                size="sm"
                onClick={() => setIsAudioOn(!isAudioOn)}
              >
                {isAudioOn ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
              </Button>
              
              <Button
                variant={isVideoOn ? "default" : "destructive"}
                size="sm"
                onClick={() => setIsVideoOn(!isVideoOn)}
              >
                {isVideoOn ? <Video className="h-4 w-4" /> : <VideoOff className="h-4 w-4" />}
              </Button>
              
              <Button
                variant={isHandRaised ? "gold" : "outline"}
                size="sm"
                onClick={() => setIsHandRaised(!isHandRaised)}
              >
                <Hand className="h-4 w-4" />
                رفع اليد
              </Button>
              
              <Button variant="outline" size="sm">
                <Monitor className="h-4 w-4" />
                مشاركة الشاشة
              </Button>
              
              <Button variant="outline" size="sm">
                <Settings className="h-4 w-4" />
              </Button>
              
              <Button variant="destructive" size="sm">
                <PhoneOff className="h-4 w-4" />
                مغادرة
              </Button>
            </div>
          </div>
        </div>

        {/* الشريط الجانبي */}
        <div className="w-80 bg-card border-l border-border flex flex-col">
          {/* قائمة المشاركين */}
          <div className="flex-1">
            <div className="p-4 border-b border-border">
              <h3 className="font-semibold text-primary flex items-center gap-2">
                <Users className="h-4 w-4" />
                المشاركين ({participants.length})
              </h3>
            </div>
            
            <div className="p-2 space-y-1 max-h-40 overflow-y-auto">
              {participants.map((participant, index) => (
                <div key={index} className="flex items-center gap-2 p-2 rounded-lg hover:bg-muted/50">
                  <Avatar className="w-6 h-6">
                    <AvatarFallback className="text-xs">
                      {participant.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{participant.name}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    {participant.speaking && (
                      <Volume2 className="h-3 w-3 text-primary" />
                    )}
                    {participant.role === "teacher" && (
                      <Badge variant="secondary" className="text-xs">مدرس</Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* منطقة الدردشة */}
          <div className="flex-1 flex flex-col">
            <div className="p-4 border-b border-border">
              <h3 className="font-semibold text-primary flex items-center gap-2">
                <MessageSquare className="h-4 w-4" />
                الدردشة
              </h3>
            </div>
            
            {/* الرسائل */}
            <div className="flex-1 p-4 space-y-3 overflow-y-auto">
              {messages.map((msg) => (
                <div key={msg.id} className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-primary">
                      {msg.sender}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {msg.time}
                    </span>
                    {msg.type === "teacher" && (
                      <Badge variant="outline" className="text-xs">مدرس</Badge>
                    )}
                  </div>
                  <p className="text-sm bg-muted p-2 rounded-lg">
                    {msg.message}
                  </p>
                </div>
              ))}
            </div>
            
            {/* إرسال رسالة */}
            <div className="p-4 border-t border-border">
              <div className="flex gap-2">
                <Input
                  placeholder="اكتب رسالتك..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                  className="flex-1"
                />
                <Button size="sm" onClick={sendMessage}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveClass;