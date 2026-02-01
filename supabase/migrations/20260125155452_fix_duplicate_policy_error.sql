-- Fix duplicate policy error by checking existence before creating

DO $$ 
BEGIN
    -- Create policy for recorded_lessons if it doesn't exist
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE schemaname = 'public' 
        AND tablename = 'recorded_lessons' 
        AND policyname = 'Users can view recorded lessons'
    ) THEN
        CREATE POLICY "Users can view recorded lessons" ON public.recorded_lessons
            FOR SELECT USING (true);
    END IF;
END $$;

DO $$ 
BEGIN
    -- Create policy for subjects if it doesn't exist
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE schemaname = 'public' 
        AND tablename = 'subjects' 
        AND policyname = 'Users can view subjects'
    ) THEN
        CREATE POLICY "Users can view subjects" ON public.subjects
            FOR SELECT USING (true);
    END IF;
END $$;

DO $$ 
BEGIN
    -- Create policy for messages if it doesn't exist
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE schemaname = 'public' 
        AND tablename = 'messages' 
        AND policyname = 'Users can view their received messages'
    ) THEN
        CREATE POLICY "Users can view their received messages" ON public.messages
            FOR SELECT USING (auth.uid() = recipient_id);
    END IF;
END $$;

DO $$ 
BEGIN
    -- Create policy for messages insert if it doesn't exist
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE schemaname = 'public' 
        AND tablename = 'messages' 
        AND policyname = 'Users can send messages'
    ) THEN
        CREATE POLICY "Users can send messages" ON public.messages
            FOR INSERT WITH CHECK (auth.uid() = sender_id);
    END IF;
END $$;