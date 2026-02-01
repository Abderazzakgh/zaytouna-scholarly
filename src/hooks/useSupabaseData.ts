import { useEffect, useState, useCallback } from 'react';
import {
  fetchCourses,
  fetchTeachers,
  fetchCourseById,
  fetchUserEnrollments,
  enrollInCourse,
  updateCourseProgress,
  Course,
  Teacher,
  Lesson,
  Enrollment,
  supabase,
} from '@/lib/supabaseClient';

interface UseDataReturn<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

interface UseCoursesReturn extends UseDataReturn<Course[]> {
  courses: Course[];
}

interface UseTeachersReturn extends UseDataReturn<Teacher[]> {
  teachers: Teacher[];
}

interface UseEnrollmentsReturn extends UseDataReturn<Enrollment[]> {
  enrollments: Enrollment[];
  enroll: (courseId: string) => Promise<void>;
  updateProgress: (enrollmentId: string, progress: number) => Promise<void>;
}

/**
 * Hook لجلب جميع المقررات
 */
export function useCourses(): UseCoursesReturn {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const { data, error: err } = await fetchCourses();
      if (err) throw err;
      setCourses(data || []);
      setError(null);
    } catch (err) {
      const errorObj = err instanceof Error ? err : new Error('Unknown error');
      setError(errorObj);
      console.error('خطأ في جلب المقررات:', errorObj);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    data: courses.length > 0 ? courses : null,
    courses,
    loading,
    error,
    refetch: fetchData,
  };
}

/**
 * Hook لجلب مقرر واحد
 */
export function useCourseById(courseId: string | undefined) {
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = useCallback(async () => {
    if (!courseId) return;

    try {
      setLoading(true);
      const { data, error: err } = await fetchCourseById(courseId);
      if (err) throw err;
      setCourse(data || null);
      setError(null);
    } catch (err) {
      const errorObj = err instanceof Error ? err : new Error('Unknown error');
      setError(errorObj);
      console.error('خطأ في جلب المقرر:', errorObj);
    } finally {
      setLoading(false);
    }
  }, [courseId]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    data: course,
    loading,
    error,
    refetch: fetchData,
  };
}

/**
 * Hook لجلب جميع المدرسين
 */
export function useTeachers(): UseTeachersReturn {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const { data, error: err } = await fetchTeachers();
      if (err) throw err;
      setTeachers(data || []);
      setError(null);
    } catch (err) {
      const errorObj = err instanceof Error ? err : new Error('Unknown error');
      setError(errorObj);
      console.error('خطأ في جلب المدرسين:', errorObj);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    data: teachers.length > 0 ? teachers : null,
    teachers,
    loading,
    error,
    refetch: fetchData,
  };
}

/**
 * Hook لجلب تسجيلات الطالب
 */
export function useUserEnrollments(userId: string | undefined): UseEnrollmentsReturn {
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = useCallback(async () => {
    if (!userId) {
      setEnrollments([]);
      setError(null);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const { data, error: err } = await fetchUserEnrollments(userId);
      if (err) throw err;
      setEnrollments(data || []);
      setError(null);
    } catch (err) {
      const errorObj = err instanceof Error ? err : new Error('Unknown error');
      setError(errorObj);
      console.error('خطأ في جلب التسجيلات:', errorObj);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  const handleEnroll = useCallback(
    async (courseId: string) => {
      if (!userId) {
        setError(new Error('يجب تسجيل الدخول أولاً'));
        return;
      }

      try {
        setLoading(true);
        const { data, error: err } = await enrollInCourse(userId, courseId);
        if (err) throw err;

        // أضف التسجيل الجديد إلى القائمة
        if (data && data[0]) {
          setEnrollments((prev) => [...prev, data[0]]);
        }
      } catch (err) {
        const errorObj = err instanceof Error ? err : new Error('Unknown error');
        setError(errorObj);
        console.error('خطأ في التسجيل:', errorObj);
        throw errorObj;
      } finally {
        setLoading(false);
      }
    },
    [userId]
  );

  const handleUpdateProgress = useCallback(
    async (enrollmentId: string, progress: number) => {
      try {
        setLoading(true);
        const { error: err } = await updateCourseProgress(enrollmentId, progress);
        if (err) throw err;

        // حدّث التقدم محلياً
        setEnrollments((prev) =>
          prev.map((e) =>
            e.id === enrollmentId ? { ...e, progress_percentage: progress } : e
          )
        );
      } catch (err) {
        const errorObj = err instanceof Error ? err : new Error('Unknown error');
        setError(errorObj);
        console.error('خطأ في تحديث التقدم:', errorObj);
        throw errorObj;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    data: enrollments.length > 0 ? enrollments : null,
    enrollments,
    loading,
    error,
    refetch: fetchData,
    enroll: handleEnroll,
    updateProgress: handleUpdateProgress,
  };
}

/**
 * Hook لجلب جميع البثوث المباشرة
 */
export function useLiveStreams() {
  const [streams, setStreams] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const data = await import('@/lib/supabaseClient').then(m => m.getLiveStreams());
      setStreams(data || []);
      setError(null);
    } catch (err) {
      const errorObj = err instanceof Error ? err : new Error('Unknown error');
      setError(errorObj);
      console.error('خطأ في جلب البثوث المباشرة:', errorObj);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    streams,
    loading,
    error,
    refetch: fetchData,
  };
}

export function useUsers() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const { data, error: err } = await supabase
        .from('users')
        .select('*')
        .order('created_at', { ascending: false });

      if (err) throw err;
      setUsers(data || []);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error'));
      console.error('Error fetching users:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { users, loading, error, refetch: fetchData };
}

export default {
  useCourses,
  useCourseById,
  useTeachers,
  useUserEnrollments,
  useUsers,
  useLiveStreams,
};
