-- Create required tables for live broadcast system if they don't exist

-- Create recorded_lessons table if it doesn't exist
CREATE TABLE IF NOT EXISTS public.recorded_lessons (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    subject TEXT,
    teacher_id UUID REFERENCES auth.users(id),
    teacher_name TEXT,
    date_recorded TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    duration TEXT,
    views INTEGER DEFAULT 0,
    likes INTEGER DEFAULT 0,
    downloaded BOOLEAN DEFAULT FALSE,
    bookmarked BOOLEAN DEFAULT FALSE,
    file_path TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create subjects table if it doesn't exist
CREATE TABLE IF NOT EXISTS public.subjects (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    code TEXT,
    teacher_id UUID REFERENCES auth.users(id),
    teacher_name TEXT,
    students_count INTEGER DEFAULT 0,
    status TEXT DEFAULT 'active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create messages table if it doesn't exist
CREATE TABLE IF NOT EXISTS public.messages (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    sender_id UUID REFERENCES auth.users(id),
    sender_name TEXT,
    sender_role TEXT DEFAULT 'student',
    recipient_id UUID REFERENCES auth.users(id),
    recipient_name TEXT,
    recipient_role TEXT DEFAULT 'student',
    subject TEXT,
    content TEXT NOT NULL,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    status TEXT DEFAULT 'sent',
    priority TEXT DEFAULT 'medium',
    attachments TEXT[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Enable Row Level Security on new tables
ALTER TABLE public.recorded_lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;

-- Create policies for new tables
CREATE POLICY "Users can view recorded lessons" ON public.recorded_lessons
    FOR SELECT USING (true);

CREATE POLICY "Users can view subjects" ON public.subjects
    FOR SELECT USING (true);

CREATE POLICY "Users can view their received messages" ON public.messages
    FOR SELECT USING (auth.uid() = recipient_id);

CREATE POLICY "Users can send messages" ON public.messages
    FOR INSERT WITH CHECK (auth.uid() = sender_id);

-- Add any missing indexes
CREATE INDEX IF NOT EXISTS idx_recorded_lessons_date ON public.recorded_lessons(date_recorded);
CREATE INDEX IF NOT EXISTS idx_subjects_name ON public.subjects(name);
CREATE INDEX IF NOT EXISTS idx_messages_timestamp ON public.messages(timestamp);