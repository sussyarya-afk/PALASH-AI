import type { User, Student, StudentProgress } from '@/types';

// --------------------------------------------------
// Demo Teachers
// --------------------------------------------------
export const DEMO_TEACHERS: User[] = [
  {
    id: 'teacher_01',
    name: 'Priya Sharma',
    email: 'teacher@palash.ai',
    role: 'teacher',
    preferredLanguage: 'sat',
    school: 'Zila Parishad Primary School, Pune',
    createdAt: '2024-06-01T00:00:00Z',
  },
  {
    id: 'teacher_02',
    name: 'Rajan Murmu',
    email: 'rajan@palash.ai',
    role: 'teacher',
    preferredLanguage: 'sat',
    school: 'Government Primary School, Jharkhand',
    createdAt: '2024-07-15T00:00:00Z',
  },
];

// --------------------------------------------------
// Demo Students
// --------------------------------------------------
export const DEMO_STUDENTS: Student[] = [
  {
    id: 'student_01',
    name: 'Aarav Patil',
    grade: 2,
    preferredLanguage: 'sat',
    teacherId: 'teacher_01',
    enrolledAt: '2024-06-10T00:00:00Z',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aarav',
  },
  {
    id: 'student_02',
    name: 'Sneha Deshmukh',
    grade: 2,
    preferredLanguage: 'sat',
    teacherId: 'teacher_01',
    enrolledAt: '2024-06-10T00:00:00Z',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sneha',
  },
  {
    id: 'student_03',
    name: 'Rohan More',
    grade: 1,
    preferredLanguage: 'sat',
    teacherId: 'teacher_01',
    enrolledAt: '2024-06-10T00:00:00Z',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rohan',
  },
  {
    id: 'student_04',
    name: 'Anita Jadhav',
    grade: 2,
    preferredLanguage: 'sat',
    teacherId: 'teacher_01',
    enrolledAt: '2024-06-11T00:00:00Z',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Anita',
  },
  {
    id: 'student_05',
    name: 'Vikram Singh',
    grade: 3,
    preferredLanguage: 'sat',
    teacherId: 'teacher_01',
    enrolledAt: '2024-06-12T00:00:00Z',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Vikram',
  },
  {
    id: 'student_06',
    name: 'Kavya Kulkarni',
    grade: 1,
    preferredLanguage: 'sat',
    teacherId: 'teacher_01',
    enrolledAt: '2024-06-12T00:00:00Z',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Kavya',
  },
  {
    id: 'student_07',
    name: 'Sita Hembram',
    grade: 2,
    preferredLanguage: 'sat',
    teacherId: 'teacher_02',
    enrolledAt: '2024-07-20T00:00:00Z',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sita',
  },
  {
    id: 'student_08',
    name: 'Mohan Tudu',
    grade: 1,
    preferredLanguage: 'sat',
    teacherId: 'teacher_02',
    enrolledAt: '2024-07-20T00:00:00Z',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mohan',
  },
  {
    id: 'student_09',
    name: 'Pooja Joshi',
    grade: 3,
    preferredLanguage: 'sat',
    teacherId: 'teacher_01',
    enrolledAt: '2024-08-01T00:00:00Z',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Pooja',
  },
  {
    id: 'student_10',
    name: 'Rahul Kadam',
    grade: 2,
    preferredLanguage: 'sat',
    teacherId: 'teacher_01',
    enrolledAt: '2024-08-05T00:00:00Z',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul',
  },
  {
    id: 'student_11',
    name: 'Divya Shinde',
    grade: 1,
    preferredLanguage: 'sat',
    teacherId: 'teacher_01',
    enrolledAt: '2024-08-10T00:00:00Z',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Divya',
  },
  {
    id: 'student_12',
    name: 'Arjun Munda',
    grade: 3,
    preferredLanguage: 'sat',
    teacherId: 'teacher_02',
    enrolledAt: '2024-08-12T00:00:00Z',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Arjun',
  }
];

// --------------------------------------------------
// Demo Student Progress
// --------------------------------------------------
export const DEMO_STUDENT_PROGRESS: StudentProgress[] = [
  {
    studentId: 'student_01',
    learningOutcomeId: 'lo_num_2_01',
    lessonId: 'lesson_mr_num_001',
    status: 'mastered',
    attempts: 2,
    lastScore: 90,
    bestScore: 90,
    hasCompletedRemedial: false,
    updatedAt: '2024-09-10T00:00:00Z',
  },
  {
    studentId: 'student_01',
    learningOutcomeId: 'lo_lit_2_01',
    lessonId: 'lesson_mr_lit_001',
    status: 'in_progress',
    attempts: 1,
    lastScore: 40,
    bestScore: 40,
    hasCompletedRemedial: false,
    updatedAt: '2024-09-11T00:00:00Z',
  },
  {
    studentId: 'student_02',
    learningOutcomeId: 'lo_num_2_01',
    lessonId: 'lesson_mr_num_001',
    status: 'needs_support',
    attempts: 3,
    lastScore: 60,
    bestScore: 65,
    hasCompletedRemedial: true,
    updatedAt: '2024-09-11T00:00:00Z',
  },
  {
    studentId: 'student_03',
    learningOutcomeId: 'lo_num_1_01',
    lessonId: 'lesson_mr_num_002',
    status: 'mastered',
    attempts: 1,
    lastScore: 100,
    bestScore: 100,
    hasCompletedRemedial: false,
    updatedAt: '2024-09-12T00:00:00Z',
  },
  {
    studentId: 'student_04',
    learningOutcomeId: 'lo_lit_2_01',
    lessonId: 'lesson_mr_lit_001',
    status: 'in_progress',
    attempts: 1,
    lastScore: 70,
    bestScore: 70,
    hasCompletedRemedial: false,
    updatedAt: '2024-09-13T00:00:00Z',
  },
  {
    studentId: 'student_05',
    learningOutcomeId: 'lo_num_3_01',
    lessonId: 'lesson_mr_num_003',
    status: 'needs_support',
    attempts: 2,
    lastScore: 50,
    bestScore: 55,
    hasCompletedRemedial: false,
    updatedAt: '2024-09-14T00:00:00Z',
  },
  {
    studentId: 'student_06',
    learningOutcomeId: 'lo_lit_1_01',
    lessonId: 'lesson_mr_lit_002',
    status: 'mastered',
    attempts: 1,
    lastScore: 85,
    bestScore: 85,
    hasCompletedRemedial: false,
    updatedAt: '2024-09-15T00:00:00Z',
  },
  {
    studentId: 'student_09',
    learningOutcomeId: 'lo_num_3_01',
    lessonId: 'lesson_mr_num_003',
    status: 'mastered',
    attempts: 1,
    lastScore: 95,
    bestScore: 95,
    hasCompletedRemedial: false,
    updatedAt: '2024-09-16T00:00:00Z',
  },
  {
    studentId: 'student_10',
    learningOutcomeId: 'lo_num_2_01',
    lessonId: 'lesson_mr_num_001',
    status: 'needs_support',
    attempts: 2,
    lastScore: 45,
    bestScore: 45,
    hasCompletedRemedial: false,
    updatedAt: '2024-09-17T00:00:00Z',
  },
];

// --------------------------------------------------
// Helper lookups
// --------------------------------------------------
export const STUDENT_MAP = Object.fromEntries(
  DEMO_STUDENTS.map((s) => [s.id, s]),
);

export function getStudentsByTeacher(teacherId: string): Student[] {
  return DEMO_STUDENTS.filter((s) => s.teacherId === teacherId);
}

export function getDemoTeacher(): User {
  return DEMO_TEACHERS[0];
}
