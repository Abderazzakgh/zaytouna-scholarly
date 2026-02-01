-- Fix existing policy conflicts by dropping and recreating with proper conditions

-- Drop existing policies if they exist and recreate them with proper conditions
DO $$ 
BEGIN
    -- Drop policy for recorded_lessons if it exists
    IF EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE schemaname = 'public' 
        AND tablename = 'recorded_lessons' 
        AND policyname = 'Users can view recorded lessons'
    ) THEN
        DROP POLICY "Users can view recorded lessons" ON public.recorded_lessons;
    END IF;
    
    -- Recreate the policy
    CREATE POLICY "Users can view recorded lessons" ON public.recorded_lessons
        FOR SELECT USING (true);
END $$;

DO $$ 
BEGIN
    -- Drop policy for subjects if it exists
    IF EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE schemaname = 'public' 
        AND tablename = 'subjects' 
        AND policyname = 'Users can view subjects'
    ) THEN
        DROP POLICY "Users can view subjects" ON public.subjects;
    END IF;
    
    -- Recreate the policy
    CREATE POLICY "Users can view subjects" ON public.subjects
        FOR SELECT USING (true);
END $$;

DO $$ 
BEGIN
    -- Drop policy for messages if it exists
    IF EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE schemaname = 'public' 
        AND tablename = 'messages' 
        AND policyname = 'Users can view their received messages'
    ) THEN
        DROP POLICY "Users can view their received messages" ON public.messages;
    END IF;
    
    -- Recreate the policy
    CREATE POLICY "Users can view their received messages" ON public.messages
        FOR SELECT USING (auth.uid() = recipient_id);
END $$;

DO $$ 
BEGIN
    -- Drop policy for messages insert if it exists
    IF EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE schemaname = 'public' 
        AND tablename = 'messages' 
        AND policyname = 'Users can send messages'
    ) THEN
        DROP POLICY "Users can send messages" ON public.messages;
    END IF;
    
    -- Recreate the policy
    CREATE POLICY "Users can send messages" ON public.messages
        FOR INSERT WITH CHECK (auth.uid() = sender_id);
END $$;