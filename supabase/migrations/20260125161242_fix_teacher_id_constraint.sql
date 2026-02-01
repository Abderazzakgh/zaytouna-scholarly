-- Fix teacher_id foreign key constraint by making it nullable to allow proper handling

-- First, remove the existing foreign key constraint
DO $$ 
BEGIN
    -- Check if the foreign key constraint exists and drop it
    IF EXISTS (
        SELECT 1 
        FROM information_schema.table_constraints 
        WHERE constraint_name = 'live_streams_teacher_id_fkey' 
        AND table_name = 'live_streams'
    ) THEN
        ALTER TABLE public.live_streams 
        DROP CONSTRAINT live_streams_teacher_id_fkey;
    END IF;
END $$;

-- Make the teacher_id column nullable
ALTER TABLE public.live_streams 
ALTER COLUMN teacher_id DROP NOT NULL;

-- Add the foreign key constraint back with proper handling
ALTER TABLE public.live_streams 
ADD CONSTRAINT live_streams_teacher_id_fkey 
FOREIGN KEY (teacher_id) REFERENCES auth.users(id) 
ON DELETE SET NULL;

-- Also ensure that the user_roles table exists and is properly set up
CREATE TABLE IF NOT EXISTS public.user_roles (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    role TEXT CHECK (role IN ('admin', 'teacher', 'student')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Enable RLS on user_roles table
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- Add policy for user_roles
DO $$ 
BEGIN
    -- Create policy if it doesn't exist
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE schemaname = 'public' 
        AND tablename = 'user_roles' 
        AND policyname = 'Users can view own roles'
    ) THEN
        CREATE POLICY "Users can view own roles" ON public.user_roles
            FOR SELECT USING (auth.uid() = user_id);
    END IF;
END $$;

DO $$ 
BEGIN
    -- Create policy if it doesn't exist
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE schemaname = 'public' 
        AND tablename = 'user_roles' 
        AND policyname = 'Users can insert own roles'
    ) THEN
        CREATE POLICY "Users can insert own roles" ON public.user_roles
            FOR INSERT WITH CHECK (auth.uid() = user_id);
    END IF;
END $$;