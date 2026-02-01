-- Insert sample live streams data for testing
-- Only insert records with NULL teacher_id to avoid foreign key constraint violations
-- Teachers will be set dynamically when users create streams through the application
INSERT INTO live_streams (title, description, subject, teacher_name, start_time, room_id, status) 
VALUES 
  ('السيرة النبوية - الحلقة 1', 'السيرة النبوية للدكتور محمد الصالحي', 'السيرة النبوية', 'الدكتور محمد الصالحي', NOW(), 'sira-nabawiya-episode1', 'scheduled'),
  ('أحكام الصلاة', 'شرح مفصل لأحكام الصلاة في الفقه الإسلامي', 'الفقة الإسلامي', 'الشيخ عبد المنعم بشر', NOW() + INTERVAL '2 days', 'salat-rules', 'scheduled');

-- Note: We don't insert user_roles here as they must be created through Supabase Auth
-- The application handles role assignment through the user interface after login