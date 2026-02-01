-- Fix RLS policies for users table to allow proper access with conditional creation
DO $$ 
BEGIN
    -- Allow authenticated users to insert into users table during registration
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE schemaname = 'public' 
        AND tablename = 'users' 
        AND policyname = 'Allow user registration'
    ) THEN
        CREATE POLICY "Allow user registration" ON public.users
            FOR INSERT WITH CHECK (auth.uid() = id);
    END IF;
END $$;

DO $$ 
BEGIN
    -- Allow users to view their own profile
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE schemaname = 'public' 
        AND tablename = 'users' 
        AND policyname = 'Users can view own profile'
    ) THEN
        CREATE POLICY "Users can view own profile" ON public.users
            FOR SELECT USING (auth.uid() = id);
    END IF;
END $$;

DO $$ 
BEGIN
    -- Allow users to update their own profile
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE schemaname = 'public' 
        AND tablename = 'users' 
        AND policyname = 'Users can update own profile'
    ) THEN
        CREATE POLICY "Users can update own profile" ON public.users
            FOR UPDATE USING (auth.uid() = id);
    END IF;
END $$;

DO $$ 
BEGIN
    -- Allow service role to manage users (for admin functions)
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE schemaname = 'public' 
        AND tablename = 'users' 
        AND policyname = 'Service role access to users'
    ) THEN
        CREATE POLICY "Service role access to users" ON public.users
            FOR ALL USING (auth.role() = 'service_role');
    END IF;
END $$;

-- Also fix policies for user_roles table if they exist
DO $$ 
BEGIN
    IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'user_roles') THEN
        -- Allow authenticated users to insert their own roles
        IF NOT EXISTS (
            SELECT 1 FROM pg_policies 
            WHERE schemaname = 'public' 
            AND tablename = 'user_roles' 
            AND policyname = 'Allow user role creation'
        ) THEN
            CREATE POLICY "Allow user role creation" ON public.user_roles
                FOR INSERT WITH CHECK (auth.uid() = user_id);
        END IF;
        
        -- Allow users to view their own roles
        IF NOT EXISTS (
            SELECT 1 FROM pg_policies 
            WHERE schemaname = 'public' 
            AND tablename = 'user_roles' 
            AND policyname = 'Users can view own roles'
        ) THEN
            CREATE POLICY "Users can view own roles" ON public.user_roles
                FOR SELECT USING (auth.uid() = user_id);
        END IF;
        
        -- Allow service role to manage user roles
        IF NOT EXISTS (
            SELECT 1 FROM pg_policies 
            WHERE schemaname = 'public' 
            AND tablename = 'user_roles' 
            AND policyname = 'Service role access to user_roles'
        ) THEN
            CREATE POLICY "Service role access to user_roles" ON public.user_roles
                FOR ALL USING (auth.role() = 'service_role');
        END IF;
    END IF;
END $$;

-- Fix policies for live_streams table as well
DO $$ 
BEGIN
    IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'live_streams') THEN
        -- Allow authenticated users to create streams
        IF NOT EXISTS (
            SELECT 1 FROM pg_policies 
            WHERE schemaname = 'public' 
            AND tablename = 'live_streams' 
            AND policyname = 'Users can create streams'
        ) THEN
            CREATE POLICY "Users can create streams" ON public.live_streams
                FOR INSERT WITH CHECK (
                    auth.uid() = teacher_id OR 
                    EXISTS (
                        SELECT 1 FROM user_roles 
                        WHERE user_id = auth.uid() AND role IN ('teacher', 'admin')
                    )
                );
        END IF;
        
        -- Allow users to update streams they created or if they're authorized
        IF NOT EXISTS (
            SELECT 1 FROM pg_policies 
            WHERE schemaname = 'public' 
            AND tablename = 'live_streams' 
            AND policyname = 'Users can update streams'
        ) THEN
            CREATE POLICY "Users can update streams" ON public.live_streams
                FOR UPDATE USING (
                    auth.uid() = teacher_id OR 
                    EXISTS (
                        SELECT 1 FROM user_roles 
                        WHERE user_id = auth.uid() AND role IN ('teacher', 'admin')
                    )
                );
        END IF;
    END IF;
END $$;