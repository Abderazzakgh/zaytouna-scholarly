// src/types/database.ts
// أنواع البيانات الكاملة من Supabase

export interface User {
  id: string;
  email: string;
  full_name: string;
  role: 'student' | 'teacher' | 'admin';
  avatar_url?: string;
  phone?: string;
  bio?: string;
  created_at: string;
  updated_at: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  instructor_id: string;
  instructor?: User;
  category: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  duration_weeks: number;
  total_lessons: number;
  price: number;
  image_url?: string;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface Lesson {
  id: string;
  course_id: string;
  title: string;
  description: string;
  video_url?: string;
  content: string;
  duration_minutes: number;
  order: number;
  created_at: string;
  updated_at: string;
}

export interface Teacher {
  id: string;
  user_id: string;
  user?: User;
  specialization: string;
  experience_years: number;
  bio: string;
  image_url?: string;
  qualifications: string[];
  created_at: string;
  updated_at: string;
}

export interface Enrollment {
  id: string;
  student_id: string;
  course_id: string;
  course?: Course;
  progress_percentage: number;
  status: 'enrolled' | 'in-progress' | 'completed' | 'dropped';
  enrolled_at: string;
  completed_at?: string;
}

export interface Discussion {
  id: string;
  course_id: string;
  author_id: string;
  author?: User;
  title: string;
  content: string;
  views: number;
  created_at: string;
  updated_at: string;
}

export interface DiscussionReply {
  id: string;
  discussion_id: string;
  author_id: string;
  author?: User;
  content: string;
  created_at: string;
  updated_at: string;
}

export interface Exam {
  id: string;
  course_id: string;
  title: string;
  description: string;
  duration_minutes: number;
  total_questions: number;
  passing_score: number;
  created_at: string;
  updated_at: string;
}

export interface ExamQuestion {
  id: string;
  exam_id: string;
  question_text: string;
  question_type: 'multiple_choice' | 'true_false' | 'essay';
  options?: {
    a: string;
    b: string;
    c: string;
    d: string;
  };
  correct_answer: string;
  order: number;
  created_at: string;
}

export interface ExamResult {
  id: string;
  student_id: string;
  exam_id: string;
  score: number;
  answers: Record<string, string>;
  completed_at: string;
}

export interface Certificate {
  id: string;
  student_id: string;
  course_id: string;
  certificate_url: string;
  issued_at: string;
}
