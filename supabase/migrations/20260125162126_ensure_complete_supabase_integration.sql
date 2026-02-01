-- Ensure complete Supabase integration for live broadcast system

-- Make sure the live_streams table has the proper structure
DO $$ 
BEGIN
    -- Add missing columns to live_streams if they don't exist
    BEGIN
        ALTER TABLE public.live_streams ADD COLUMN IF NOT EXISTS room_id TEXT;
    EXCEPTION
        WHEN duplicate_column THEN
            -- Column already exists, do nothing
            NULL;
    END;

    BEGIN
        ALTER TABLE public.live_streams ADD COLUMN IF NOT EXISTS participants TEXT[];
    EXCEPTION
        WHEN duplicate_column THEN
            -- Column already exists, do nothing
            NULL;
    END;

    BEGIN
        ALTER TABLE public.live_streams ADD COLUMN IF NOT EXISTS chat_enabled BOOLEAN DEFAULT TRUE;
    EXCEPTION
        WHEN duplicate_column THEN
            -- Column already exists, do nothing
            NULL;
    END;

    BEGIN
        ALTER TABLE public.live_streams ADD COLUMN IF NOT EXISTS recording_available BOOLEAN DEFAULT FALSE;
    EXCEPTION
        WHEN duplicate_column THEN
            -- Column already exists, do nothing
            NULL;
    END;

    BEGIN
        ALTER TABLE public.live_streams ADD COLUMN IF NOT EXISTS start_time TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP;
    EXCEPTION
        WHEN duplicate_column THEN
            -- Column already exists, do nothing
            NULL;
    END;

    BEGIN
        ALTER TABLE public.live_streams ADD COLUMN IF NOT EXISTS end_time TIMESTAMP WITH TIME ZONE;
    EXCEPTION
        WHEN duplicate_column THEN
            -- Column already exists, do nothing
            NULL;
    END;
END $$;

-- Ensure proper RLS policies for live_streams table
DO $$ 
BEGIN
    -- Drop existing policies if they exist and recreate them properly
    IF EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE schemaname = 'public' 
        AND tablename = 'live_streams' 
        AND policyname = 'Users can view live streams'
    ) THEN
        DROP POLICY "Users can view live streams" ON public.live_streams;
    END IF;

    -- Create policy for viewing live streams
    CREATE POLICY "Users can view live streams" ON public.live_streams
        FOR SELECT USING (true);
END $$;

DO $$ 
BEGIN
    -- Drop existing policy if it exists and recreate it
    IF EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE schemaname = 'public' 
        AND tablename = 'live_streams' 
        AND policyname = 'Teachers can create streams'
    ) THEN
        DROP POLICY "Teachers can create streams" ON public.live_streams;
    END IF;

    -- Create policy for creating streams
    CREATE POLICY "Teachers can create streams" ON public.live_streams
        FOR INSERT WITH CHECK (
            EXISTS (
                SELECT 1 FROM user_roles 
                WHERE user_id = auth.uid() AND role IN ('teacher', 'admin')
            )
        );
END $$;

DO $$ 
BEGIN
    -- Drop existing policy if it exists and recreate it
    IF EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE schemaname = 'public' 
        AND tablename = 'live_streams' 
        AND policyname = 'Teachers can update streams'
    ) THEN
        DROP POLICY "Teachers can update streams" ON public.live_streams;
    END IF;

    -- Create policy for updating streams
    CREATE POLICY "Teachers can update streams" ON public.live_streams
        FOR UPDATE USING (
            EXISTS (
                SELECT 1 FROM user_roles 
                WHERE user_id = auth.uid() AND role IN ('teacher', 'admin')
            )
        );
END $$;

-- Ensure proper indexes exist
CREATE INDEX IF NOT EXISTS idx_live_streams_status ON public.live_streams(status);
CREATE INDEX IF NOT EXISTS idx_live_streams_start_time ON public.live_streams(start_time);
CREATE INDEX IF NOT EXISTS idx_live_streams_room_id ON public.live_streams(room_id);

-- Insert sample data if no records exist
DO $$ 
DECLARE
    stream_count INTEGER;
BEGIN
    SELECT COUNT(*) INTO stream_count FROM public.live_streams;
    
    IF stream_count = 0 THEN
        INSERT INTO public.live_streams (
            title, 
            description, 
            subject, 
            teacher_name, 
            start_time, 
            room_id, 
            status
        ) VALUES 
            ('السيرة النبوية - الحلقة 1', 'السيرة النبوية للدكتور محمد الصالحي', 'السيرة النبوية', 'الدكتور محمد الصالحي', NOW(), 'sira-nabawiya-episode1', 'scheduled'),
            ('أحكام الصلاة', 'شرح مفصل لأحكام الصلاة في الفقه الإسلامي', 'الفقة الإسلامي', 'الشيخ عبد المنعم بشر', NOW() + INTERVAL '2 hours', 'salat-rules', 'scheduled');
    END IF;
END $$;