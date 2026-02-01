import { useEffect, useState } from 'react';
import supabase from '@/lib/supabaseClient';

// Types for our educational system
export interface Student {
  id: string;
  user_id: string;
  full_name: string;
  email: string;
  enrollment_date: string;
  status: 'active' | 'inactive' | 'graduated';
  avatar_url?: string;
}

export interface Teacher {
  id: string;
  user_id: string;
  full_name: string;
  email: string;
  specialization: string;
  experience_years: number;
  bio: string;
  qualifications: string[];
  rating: number;
  total_students: number;
  avatar_url?: string;
}

export interface Admin {
  id: string;
  user_id: string;
  full_name: string;
  email: string;
  department: string;
  permissions: string[];
  avatar_url?: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  teacher_id: string;
  teacher?: Teacher;
  category: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  duration_weeks: number;
  total_lessons: number;
  price: number;
  student_count: number;
  rating: number;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface Enrollment {
  id: string;
  student_id: string;
  student?: Student;
  course_id: string;
  course?: Course;
  progress_percentage: number;
  status: 'enrolled' | 'in-progress' | 'completed' | 'dropped';
  enrolled_at: string;
  completed_at?: string;
}

export interface Assignment {
  id: string;
  course_id: string;
  course?: Course;
  title: string;
  description: string;
  due_date: string;
  max_points: number;
  created_at: string;
}

export interface Submission {
  id: string;
  assignment_id: string;
  assignment?: Assignment;
  student_id: string;
  student?: Student;
  submitted_at: string;
  grade?: number;
  feedback?: string;
  status: 'submitted' | 'graded' | 'pending';
}

// Hook for student-teacher relationships
export const useStudentTeacherRelationships = (userId: string, userRole: string) => {
  const [relationships, setRelationships] = useState<{
    myStudents: Student[];
    myTeachers: Teacher[];
    myCourses: Course[];
    myEnrollments: Enrollment[];
  }>({
    myStudents: [],
    myTeachers: [],
    myCourses: [],
    myEnrollments: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        if (userRole === 'student') {
          // Get student's enrollments and teachers
          const { data: enrollments, error: enrollError } = await supabase
            .from('enrollments')
            .select(`
              *,
              course:courses(*, teacher:users(*)),
              student:users(*)
            `)
            .eq('student_id', userId);

          if (enrollError) throw enrollError;

          // Extract unique teachers and courses
          const teachers = [...new Set(enrollments?.map(e => e.course?.teacher).filter(Boolean) || [])];
          const courses = enrollments?.map(e => e.course).filter(Boolean) || [];

          setRelationships({
            myStudents: [],
            myTeachers: teachers as Teacher[],
            myCourses: courses as Course[],
            myEnrollments: enrollments as Enrollment[] || []
          });
        } 
        else if (userRole === 'teacher') {
          // Get teacher's courses and students
          const { data: courses, error: courseError } = await supabase
            .from('courses')
            .select('*')
            .eq('instructor_id', userId);

          if (courseError) throw courseError;

          // Get students enrolled in teacher's courses
          const courseIds = courses?.map(c => c.id) || [];
          const { data: enrollments, error: enrollError } = await supabase
            .from('enrollments')
            .select(`
              *,
              student:users(*),
              course:courses(*)
            `)
            .in('course_id', courseIds);

          if (enrollError) throw enrollError;

          const students = [...new Set(enrollments?.map(e => e.student).filter(Boolean) || [])];

          setRelationships({
            myStudents: students as Student[],
            myTeachers: [],
            myCourses: courses as Course[] || [],
            myEnrollments: enrollments as Enrollment[] || []
          });
        }
        else if (userRole === 'admin') {
          // Get all students and teachers for admin
          const { data: students, error: studentError } = await supabase
            .from('users')
            .select('*')
            .eq('role', 'student');

          const { data: teachers, error: teacherError } = await supabase
            .from('users')
            .select('*')
            .eq('role', 'teacher');

          const { data: courses, error: courseError } = await supabase
            .from('courses')
            .select('*');

          if (studentError || teacherError || courseError) {
            throw new Error('Failed to fetch admin data');
          }

          setRelationships({
            myStudents: students as Student[] || [],
            myTeachers: teachers as Teacher[] || [],
            myCourses: courses as Course[] || [],
            myEnrollments: []
          });
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
        console.error('Error fetching relationships:', err);
      } finally {
        setLoading(false);
      }
    };

    if (userId && userRole) {
      fetchData();
    }
  }, [userId, userRole]);

  return { ...relationships, loading, error };
};

// Hook for assignments and submissions
export const useAssignments = (courseId?: string, userId?: string, userRole?: string) => {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch assignments
        let assignmentQuery = supabase.from('assignments').select('*');
        if (courseId) {
          assignmentQuery = assignmentQuery.eq('course_id', courseId);
        }
        
        const { data: assignmentsData, error: assignError } = await assignmentQuery;
        if (assignError) throw assignError;

        // Fetch submissions based on user role
        let submissionQuery = supabase.from('submissions').select(`
          *,
          assignment:assignments(*),
          student:users(*)
        `);
        
        if (userRole === 'student' && userId) {
          submissionQuery = submissionQuery.eq('student_id', userId);
        } else if (userRole === 'teacher' && courseId) {
          // Get all submissions for teacher's courses
          const { data: courseAssignments } = await supabase
            .from('assignments')
            .select('id')
            .eq('course_id', courseId);
          
          const assignmentIds = courseAssignments?.map(a => a.id) || [];
          if (assignmentIds.length > 0) {
            submissionQuery = submissionQuery.in('assignment_id', assignmentIds);
          }
        }

        const { data: submissionsData, error: submitError } = await submissionQuery;
        if (submitError) throw submitError;

        setAssignments(assignmentsData as Assignment[] || []);
        setSubmissions(submissionsData as Submission[] || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
        console.error('Error fetching assignments:', err);
      } finally {
        setLoading(false);
      }
    };

    if (courseId || (userId && userRole)) {
      fetchData();
    }
  }, [courseId, userId, userRole]);

  return { assignments, submissions, loading, error };
};

// Hook for course analytics
export const useCourseAnalytics = (courseId: string) => {
  const [analytics, setAnalytics] = useState({
    totalStudents: 0,
    completionRate: 0,
    averageProgress: 0,
    totalAssignments: 0,
    gradedSubmissions: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        setLoading(true);

        // Get total students
        const { count: totalStudents } = await supabase
          .from('enrollments')
          .select('*', { count: 'exact', head: true })
          .eq('course_id', courseId);

        // Get completion rate
        const { count: completedCount } = await supabase
          .from('enrollments')
          .select('*', { count: 'exact', head: true })
          .eq('course_id', courseId)
          .eq('status', 'completed');

        // Get average progress
        const { data: enrollments } = await supabase
          .from('enrollments')
          .select('progress_percentage')
          .eq('course_id', courseId);

        const avgProgress = enrollments?.length 
          ? enrollments.reduce((sum, e) => sum + (e.progress_percentage || 0), 0) / enrollments.length
          : 0;

        // Get assignments count
        const { count: totalAssignments } = await supabase
          .from('assignments')
          .select('*', { count: 'exact', head: true })
          .eq('course_id', courseId);

        // Get graded submissions
        const { data: assignments } = await supabase
          .from('assignments')
          .select('id')
          .eq('course_id', courseId);

        const assignmentIds = assignments?.map(a => a.id) || [];
        let gradedCount = 0;
        if (assignmentIds.length > 0) {
          const { count } = await supabase
            .from('submissions')
            .select('*', { count: 'exact', head: true })
            .in('assignment_id', assignmentIds)
            .neq('grade', null);
          gradedCount = count || 0;
        }

        setAnalytics({
          totalStudents: totalStudents || 0,
          completionRate: totalStudents ? Math.round((completedCount || 0) / totalStudents * 100) : 0,
          averageProgress: Math.round(avgProgress),
          totalAssignments: totalAssignments || 0,
          gradedSubmissions: gradedCount
        });
      } catch (err) {
        console.error('Error fetching analytics:', err);
      } finally {
        setLoading(false);
      }
    };

    if (courseId) {
      fetchAnalytics();
    }
  }, [courseId]);

  return { analytics, loading };
};

// Utility functions for role relationships
export const getRoleRelationships = (userRole: string) => {
  const relationships: Record<string, string[]> = {
    student: ['teacher', 'course', 'assignment'],
    teacher: ['student', 'course', 'assignment'],
    admin: ['student', 'teacher', 'course', 'assignment']
  };
  
  return relationships[userRole] || [];
};

export const getRolePermissions = (userRole: string) => {
  const permissions: Record<string, string[]> = {
    student: [
      'view_courses',
      'enroll_courses',
      'submit_assignments',
      'view_grades',
      'participate_discussions'
    ],
    teacher: [
      'create_courses',
      'manage_courses',
      'grade_assignments',
      'view_student_progress',
      'create_assignments'
    ],
    admin: [
      'manage_users',
      'manage_courses',
      'view_analytics',
      'manage_system',
      'approve_content'
    ]
  };
  
  return permissions[userRole] || [];
};