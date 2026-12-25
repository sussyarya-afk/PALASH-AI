// ====================================================
// PALASH AI — Core Type Definitions
// ====================================================

// --------------------------------------------------
// Language
// --------------------------------------------------
export type LanguageId = 'sat';

export interface Language {
  id: LanguageId;
  name: string;
  nativeName: string;
  script: 'devanagari' | 'ol_chiki' | 'latin';
  rtl: boolean;
}

// --------------------------------------------------
// User / Auth
// --------------------------------------------------
export type UserRole = 'teacher' | 'student' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
  preferredLanguage: LanguageId;
  school?: string;
  grade?: number;
  createdAt: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

// --------------------------------------------------
// FLN Curriculum
// --------------------------------------------------
export type FLNDomain = 'literacy' | 'numeracy';
export type Grade = 1 | 2 | 3 | 4 | 5;

export interface LearningOutcome {
  id: string;
  code: string;
  title: string;
  description: string;
  grade: Grade;
  domain: FLNDomain;
  competencyIndicators: string[];
  tags: string[];
}

// --------------------------------------------------
// Lesson
// --------------------------------------------------
export type LessonStatus = 'draft' | 'published' | 'archived';
export type SyncStatus = 'synced' | 'pending' | 'offline' | 'downloading';

export interface LessonSection {
  id: string;
  type:
    | 'introduction'
    | 'objective'
    | 'explanation'
    | 'example'
    | 'activity'
    | 'practice'
    | 'assessment';
  title: string;
  content: string;
  audioUrl?: string;
  imageUrl?: string;
  order: number;
}

export interface Lesson {
  revision?: number;
  draftContent?: LessonDraftContent;
  offlineAudio?: Blob;
  id: string;
  title: string;
  languageId: LanguageId;
  grade: Grade;
  domain: FLNDomain;
  learningOutcomeId: string;
  status: LessonStatus;
  sections: LessonSection[];
  createdAt: string;
  updatedAt: string;
  syncStatus: SyncStatus;
  isOfflineAvailable: boolean;
  authorId: string;
  estimatedDuration: number; // minutes
}

export interface LessonDraftContent {
  title: string;
  objectives: string[];
  steps: string[];
  activities: string[];
  quiz: { question: string; answer: string }[];
}

// --------------------------------------------------
// Activity
// --------------------------------------------------
export type ActivityType =
  | 'multiple_choice'
  | 'image_choice'
  | 'matching'
  | 'fill_blank'
  | 'ordering'
  | 'counting';

export interface ActivityOption {
  id: string;
  label: string;
  imageUrl?: string;
  isCorrect: boolean;
}

export interface ActivityQuestion {
  id: string;
  type: ActivityType;
  prompt: string;
  promptImageUrl?: string;
  objectCount?: number; // for counting activities
  options: ActivityOption[];
  explanation?: string;
  difficultyLevel: 1 | 2 | 3;
}

export interface Activity {
  id: string;
  lessonId: string;
  title: string;
  instructions: string;
  questions: ActivityQuestion[];
  languageId: LanguageId;
  isRemedial: boolean;
}

// --------------------------------------------------
// Assessment
// --------------------------------------------------
export interface AssessmentAttempt {
  questionId: string;
  selectedOptionId: string;
  isCorrect: boolean;
  timeSpentSeconds: number;
}

export interface AssessmentResult {
  id: string;
  assessmentId: string;
  studentId: string;
  lessonId: string;
  learningOutcomeId: string;
  attempts: AssessmentAttempt[];
  score: number; // 0–100
  totalQuestions: number;
  correctAnswers: number;
  isMastered: boolean;
  masteryThreshold: number; // e.g. 80
  isRemedial: boolean;
  completedAt: string;
}

// --------------------------------------------------
// Student
// --------------------------------------------------
export interface Student {
  id: string;
  name: string;
  grade: Grade;
  preferredLanguage: LanguageId;
  avatarUrl?: string;
  teacherId: string;
  enrolledAt: string;
}

export interface StudentProgress {
  studentId: string;
  learningOutcomeId: string;
  lessonId: string;
  status: 'not_started' | 'in_progress' | 'mastered' | 'needs_support';
  attempts: number;
  lastScore: number;
  bestScore: number;
  hasCompletedRemedial: boolean;
  updatedAt: string;
}

// --------------------------------------------------
// Offline / Sync
// --------------------------------------------------
export type SyncQueueItemType =
  | 'lesson'
  | 'assessment_result'
  | 'student_progress';

export interface SyncQueueItem {
  id: string;
  type: SyncQueueItemType;
  data: unknown;
  createdAt: string;
  retryCount: number;
}

// --------------------------------------------------
// UI / Application State
// --------------------------------------------------
export interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  description?: string;
  duration?: number;
}

export interface NavigationItem {
  id: string;
  label: string;
  href: string;
  icon: string;
  badge?: number;
}
