import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Live stream functions
export const createLiveStream = async (streamData: {
  title: string;
  description?: string;
  subject?: string;
  teacher_id: string;
  teacher_name: string;
  start_time: string;
  room_id: string;
}) => {
  const { data, error } = await supabase
    .from('live_streams')
    .insert([streamData])
    .select()
    .single();
  
  if (error) throw error;
  return data;
};

export const updateLiveStreamStatus = async (streamId: string, status: 'scheduled' | 'live' | 'ended') => {
  const { data, error } = await supabase
    .from('live_streams')
    .update({ status })
    .eq('id', streamId)
    .select()
    .single();
  
  if (error) throw error;
  return data;
};

export const getLiveStreams = async () => {
  const { data, error } = await supabase
    .from('live_streams')
    .select('*')
    .order('start_time', { ascending: false });
  
  if (error) throw error;
  return data;
};

export const getLiveStreamById = async (streamId: string) => {
  const { data, error } = await supabase
    .from('live_streams')
    .select('*')
    .eq('id', streamId)
    .single();
  
  if (error) throw error;
  return data;
};

export const getLiveStreamsByTeacher = async (teacherId: string) => {
  const { data, error } = await supabase
    .from('live_streams')
    .select('*')
    .eq('teacher_id', teacherId)
    .order('start_time', { ascending: false });
  
  if (error) throw error;
  return data;
};

export const getLiveStreamsByStatus = async (status: string) => {
  const { data, error } = await supabase
    .from('live_streams')
    .select('*')
    .eq('status', status)
    .order('start_time', { ascending: false });
  
  if (error) throw error;
  return data;
};

// أنواع البيانات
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
  progress_percentage: number;
  status: 'enrolled' | 'in-progress' | 'completed' | 'dropped';
  enrolled_at: string;
  completed_at?: string;
}

// وظائف Helper للمصادقة

/**
 * تسجيل مستخدم جديد
 */
export async function signUp(
  email: string,
  password: string,
  fullName: string,
  role: 'student' | 'teacher' | 'admin' = 'student'
) {
  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          role,
        },
      },
    });

    if (error) throw error;

    // إنشاء ملف شخصي للمستخدم
    if (data.user) {
      await supabase.from('users').insert({
        id: data.user.id,
        email,
        full_name: fullName,
        role,
      });
    }

    return { data, error: null };
  } catch (error) {
    console.error('خطأ في التسجيل:', error);
    return { data: null, error };
  }
}

/**
 * تسجيل دخول المستخدم
 */
export async function signIn(email: string, password: string) {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('خطأ في تسجيل الدخول:', error);
    return { data: null, error };
  }
}

/**
 * تسجيل الخروج
 */
export async function signOut() {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    return { error: null };
  } catch (error) {
    console.error('خطأ في تسجيل الخروج:', error);
    return { error };
  }
}

/**
 * الحصول على المستخدم الحالي
 */
export async function getCurrentUser() {
  try {
    const { data, error } = await supabase.auth.getUser();
    if (error) {
      // Don't log 'Auth session missing!' as an error since it's expected
      if (error.message !== 'Auth session missing!') {
        console.error('خطأ في جلب بيانات المستخدم:', error);
      }
      throw error;
    }
    return { data, error: null };
  } catch (error) {
    // Only log actual errors, not missing sessions
    if (error instanceof Error && error.message !== 'Auth session missing!') {
      console.error('خطأ في جلب بيانات المستخدم:', error);
    }
    return { data: null, error };
  }
}

/**
 * الاستماع لتغييرات حالة المصادقة
 */
export function onAuthStateChange(callback: (user: { id: string; email?: string }) => void) {
  return supabase.auth.onAuthStateChange((_event, session) => {
    callback(session?.user || null);
  });
}

// وظائف Helper للبيانات

/**
 * جلب جميع المقررات
 */
export async function fetchCourses() {
  try {
    const { data, error } = await supabase
      .from('courses')
      .select('*, instructor:users(full_name, avatar_url)')
      .eq('is_published', true)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('خطأ في جلب المقررات:', error);
    return { data: null, error };
  }
}

/**
 * جلب مقرر واحد بناءً على الـ ID
 */
export async function fetchCourseById(courseId: string) {
  try {
    const { data, error } = await supabase
      .from('courses')
      .select('*, instructor:users(full_name, avatar_url, bio)')
      .eq('id', courseId)
      .single();

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('خطأ في جلب المقرر:', error);
    return { data: null, error };
  }
}

/**
 * جلب جميع المدرسين
 */
export async function fetchTeachers() {
  try {
    const { data, error } = await supabase
      .from('teachers')
      .select('*, user:users(full_name, email, avatar_url)')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('خطأ في جلب المدرسين:', error);
    return { data: null, error };
  }
}

/**
 * جلب التسجيلات (Enrollments) للمستخدم
 */
export async function fetchUserEnrollments(userId: string) {
  try {
    const { data, error } = await supabase
      .from('enrollments')
      .select('*, course:courses(title, image_url, description)')
      .eq('student_id', userId);

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('خطأ في جلب التسجيلات:', error);
    return { data: null, error };
  }
}

/**
 * إضافة مقرر جديد (للمدرسين فقط)
 */
export async function createCourse(courseData: Partial<Course>) {
  try {
    const { data, error } = await supabase
      .from('courses')
      .insert([courseData])
      .select();

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('خطأ في إنشاء المقرر:', error);
    return { data: null, error };
  }
}

/**
 * تسجيل الطالب في مقرر
 */
export async function enrollInCourse(studentId: string, courseId: string) {
  try {
    const { data, error } = await supabase
      .from('enrollments')
      .insert([
        {
          student_id: studentId,
          course_id: courseId,
          status: 'enrolled',
        },
      ])
      .select();

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('خطأ في التسجيل في المقرر:', error);
    return { data: null, error };
  }
}

/**
 * تحديث تقدم الطالب في المقرر
 */
export async function updateCourseProgress(
  enrollmentId: string,
  progress: number
) {
  try {
    const { data, error } = await supabase
      .from('enrollments')
      .update({ progress_percentage: progress })
      .eq('id', enrollmentId)
      .select();

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('خطأ في تحديث التقدم:', error);
    return { data: null, error };
  }
}

export default supabase;
