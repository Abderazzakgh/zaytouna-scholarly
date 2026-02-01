-- Create user_roles table if it doesn't exist
CREATE TABLE IF NOT EXISTS user_roles (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    role VARCHAR(20) NOT NULL CHECK (role IN ('admin', 'teacher', 'student')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, role)
);

-- Enable RLS for user_roles
ALTER TABLE user_roles ENABLE ROW LEVEL SECURITY;

-- Create policy for user_roles if it doesn't exist
DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE schemaname = 'public' 
        AND tablename = 'user_roles' 
        AND policyname = 'Users can view own roles'
    ) THEN
        CREATE POLICY "Users can view own roles" ON user_roles
            FOR SELECT USING (auth.uid() = user_id);
    END IF;
END $$;

-- Create live_streams table for managing live broadcasts
CREATE TABLE IF NOT EXISTS live_streams (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    subject VARCHAR(255),
    teacher_id UUID REFERENCES auth.users(id),
    teacher_name VARCHAR(255),
    start_time TIMESTAMP WITH TIME ZONE,
    end_time TIMESTAMP WITH TIME ZONE,
    participants UUID[], -- Array of user IDs who joined
    status VARCHAR(20) DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'live', 'ended')),
    recording_available BOOLEAN DEFAULT FALSE,
    chat_enabled BOOLEAN DEFAULT TRUE,
    materials TEXT[],
    room_id VARCHAR(255) UNIQUE NOT NULL, -- Unique identifier for Jitsi room
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE live_streams ENABLE ROW LEVEL SECURITY;

-- Create policies for live_streams if they don't exist
DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE schemaname = 'public' 
        AND tablename = 'live_streams' 
        AND policyname = 'Anyone can view live streams'
    ) THEN
        CREATE POLICY "Anyone can view live streams" ON live_streams
            FOR SELECT USING (true);
    END IF;
END $$;

DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE schemaname = 'public' 
        AND tablename = 'live_streams' 
        AND policyname = 'Teachers and admins can create streams'
    ) THEN
        CREATE POLICY "Teachers and admins can create streams" ON live_streams
            FOR INSERT WITH CHECK (
                auth.uid() = teacher_id OR 
                EXISTS (
                    SELECT 1 FROM user_roles 
                    WHERE user_id = auth.uid() AND role IN ('teacher', 'admin')
                )
            );
    END IF;
END $$;

DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE schemaname = 'public' 
        AND tablename = 'live_streams' 
        AND policyname = 'Teachers and admins can update streams'
    ) THEN
        CREATE POLICY "Teachers and admins can update streams" ON live_streams
            FOR UPDATE USING (
                auth.uid() = teacher_id OR 
                EXISTS (
                    SELECT 1 FROM user_roles 
                    WHERE user_id = auth.uid() AND role IN ('teacher', 'admin')
                )
            );
    END IF;
END $$;

-- Create indexes for better performance if they don't exist
DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_indexes 
        WHERE schemaname = 'public' 
        AND tablename = 'live_streams' 
        AND indexname = 'idx_live_streams_status'
    ) THEN
        CREATE INDEX idx_live_streams_status ON live_streams(status);
    END IF;
END $$;

DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_indexes 
        WHERE schemaname = 'public' 
        AND tablename = 'live_streams' 
        AND indexname = 'idx_live_streams_teacher_id'
    ) THEN
        CREATE INDEX idx_live_streams_teacher_id ON live_streams(teacher_id);
    END IF;
END $$;

DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_indexes 
        WHERE schemaname = 'public' 
        AND tablename = 'live_streams' 
        AND indexname = 'idx_live_streams_room_id'
    ) THEN
        CREATE INDEX idx_live_streams_room_id ON live_streams(room_id);
    END IF;
END $$;

-- Create updated_at trigger if it doesn't exist
DO $$ 
BEGIN
    -- Create the trigger only if it doesn't exist (assuming function already exists)
    IF NOT EXISTS (
        SELECT 1 FROM pg_trigger 
        WHERE tgname = 'update_live_streams_updated_at'
    ) THEN
        CREATE TRIGGER update_live_streams_updated_at 
            BEFORE UPDATE ON live_streams 
            FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
    END IF;
END $$;