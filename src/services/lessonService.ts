/**
 * PALASH AI — Lesson Service (Mock)
 *
 * All functions return mock data with realistic delays.
 * Replace implementations with real API calls when backend is ready.
 */
import { sleep } from '@/lib/utils';
import { saveLessonOffline, getOfflineLessons, getOfflineLesson } from '@/lib/indexedDB';
import { DEMO_LESSONS, LESSON_MAP, getLessonsByTeacher } from '@/data/lessons';
import { LEARNING_OUTCOMES, getLearningOutcomesByGradeAndDomain } from '@/data/curriculum';
import type { Lesson, LearningOutcome, FLNDomain, Grade } from '@/types';

// --------------------------------------------------
// Learning Outcomes
// --------------------------------------------------

export async function getLearningOutcomes(
  grade: Grade,
  domain: FLNDomain,
): Promise<LearningOutcome[]> {
  await sleep(300); // simulate network latency
  return getLearningOutcomesByGradeAndDomain(grade, domain);
}

export async function getAllLearningOutcomes(): Promise<LearningOutcome[]> {
  await sleep(200);
  return LEARNING_OUTCOMES;
}

// --------------------------------------------------
// Lesson CRUD
// --------------------------------------------------

export async function getLesson(id: string): Promise<Lesson> {
  await sleep(400);

  const lesson = LESSON_MAP[id];
  if (!lesson) {
    throw new Error(`Lesson not found: ${id}`);
  }
  return lesson;
}

export async function getLessons(teacherId: string): Promise<Lesson[]> {
  await sleep(500);
  return getLessonsByTeacher(teacherId);
}

export async function getAllLessons(): Promise<Lesson[]> {
  await sleep(400);
  return DEMO_LESSONS;
}

export async function saveLesson(lesson: Partial<Lesson> & { id: string }): Promise<Lesson> {
  await sleep(600);
  // In mock mode, just return the lesson as saved
  return {
    ...DEMO_LESSONS[0],
    ...lesson,
    updatedAt: new Date().toISOString(),
  } as Lesson;
}

// --------------------------------------------------
// Lesson Generation (Mock AI)
// --------------------------------------------------

export interface GenerateLessonInput {
  grade: Grade;
  domain: FLNDomain;
  learningOutcomeId: string;
  languageId: string;
}

/**
 * MOCK lesson generation.
 * Simulates an AI pipeline with step-by-step progress callbacks.
 *
 * This is NOT real AI. It returns a pre-built lesson from mock data.
 * Future: calls FastAPI /api/lessons/generate endpoint.
 */
export async function generateLesson(
  input: GenerateLessonInput,
  onProgress?: (step: string, progress: number) => void,
): Promise<Lesson> {
  const steps = [
    { message: 'Understanding learning outcome...', progress: 20 },
    { message: 'Creating pedagogical framework...', progress: 40 },
    { message: 'Generating lesson content...', progress: 60 },
    { message: 'Localizing to mother tongue...', progress: 80 },
    { message: 'Preparing lesson...', progress: 100 },
  ];

  for (const step of steps) {
    await sleep(800);
    onProgress?.(step.message, step.progress);
  }

  // Return a relevant mock lesson
  const matchingLesson = DEMO_LESSONS.find(
    (l) =>
      l.learningOutcomeId === input.learningOutcomeId &&
      l.languageId === input.languageId,
  );

  return matchingLesson ?? {
    ...DEMO_LESSONS[0],
    id: `lesson_generated_${Date.now()}`,
    learningOutcomeId: input.learningOutcomeId,
    grade: input.grade,
    domain: input.domain,
    languageId: input.languageId as Lesson['languageId'],
    status: 'draft',
    syncStatus: 'pending',
    isOfflineAvailable: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

// --------------------------------------------------
// Offline operations (delegates to IndexedDB)
// --------------------------------------------------

export { saveLessonOffline, getOfflineLessons, getOfflineLesson };
