/**
 * Teacher lesson API, curriculum data and frontend-only demo fallback.
 */
import { isSupportedLanguage } from '@/data/languages';
import { sleep } from '@/lib/utils';
import { saveLessonOffline, getOfflineLessons, getOfflineLesson } from '@/lib/indexedDB';
import { DEMO_LESSONS, LESSON_MAP, getLessonsByTeacher } from '@/data/lessons';
import { LEARNING_OUTCOMES, getLearningOutcomesByGradeAndDomain } from '@/data/curriculum';
import type { Lesson, LessonDraftContent, LessonSection, LearningOutcome, FLNDomain, Grade, LanguageId } from '@/types';
import { backendAudio, backendJson, IS_MOCK_MODE } from '@/services/api';

const DEMO_DRAFTS_KEY = 'palash_demo_drafts_v1';

function getDemoDrafts(): Lesson[] {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(DEMO_DRAFTS_KEY) ?? '[]');
    return Array.isArray(stored) ? stored.filter(lesson =>
      lesson && typeof lesson.id === 'string' && typeof lesson.authorId === 'string' &&
      typeof lesson.title === 'string' && Array.isArray(lesson.sections) &&
      isSupportedLanguage(lesson.languageId)) : [];
  } catch {
    return [];
  }
}

type BackendLesson = Pick<Lesson, 'id' | 'authorId' | 'grade' | 'domain' | 'learningOutcomeId' | 'languageId' | 'createdAt' | 'updatedAt'> & {
  status: 'draft' | 'approved';
  revision: number;
  content: LessonDraftContent;
};

function fromBackend({ content, status, ...lesson }: BackendLesson): Lesson {
  const groups: { type: LessonSection['type']; title: string; lines: string[] }[] = [
    { type: 'objective', title: 'Learning objectives', lines: content.objectives },
    { type: 'explanation', title: 'Lesson steps', lines: content.steps },
    { type: 'activity', title: 'Practice activities', lines: content.activities },
    { type: 'assessment', title: 'Quiz', lines: content.quiz.map(item => item.question) },
    { type: 'assessment', title: 'Teacher answer key', lines: content.quiz.map(item => item.answer) },
  ];
  return {
    ...lesson,
    title: content.title,
    draftContent: content,
    status: status === 'approved' ? 'published' : 'draft',
    sections: groups.map(({ type, title, lines }, index) => ({
      id: `${lesson.id}-${index}`, type, title, order: index + 1,
      content: lines.map((line, i) => `${i + 1}. ${line}`).join('\n'),
    })),
    estimatedDuration: 0,
    syncStatus: 'synced',
    isOfflineAvailable: false,
  };
}

export async function reviewLesson(lesson: Lesson, content?: LessonDraftContent): Promise<Lesson> {
  const path = `/api/lessons/${lesson.id}`;
  const result = content
    ? await backendJson<BackendLesson>(path, 'PATCH', { revision: lesson.revision, content })
    : await backendJson<BackendLesson>(`${path}/approve`, 'POST', { revision: lesson.revision });
  return fromBackend(result);
}

export async function downloadNarration(lesson: Lesson) {
  if (lesson.revision === undefined) throw new Error('Narration requires a backend lesson.');
  return backendAudio(`/api/lessons/${lesson.id}/audio`, lesson.revision);
}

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

export async function getLesson(id: string, teacherId?: string): Promise<Lesson> {
  if (!IS_MOCK_MODE) return fromBackend(await backendJson<BackendLesson>(`/api/lessons/${id}`));
  await sleep(400);

  const lesson = getDemoDrafts().find(draft => draft.id === id) ?? LESSON_MAP[id] ?? await getOfflineLesson(id);
  if (!lesson || (teacherId && lesson.authorId !== teacherId)) {
    throw new Error('Lesson not found.');
  }
  return lesson;
}

export async function getLessons(teacherId: string): Promise<Lesson[]> {
  if (!IS_MOCK_MODE) return (await backendJson<BackendLesson[]>('/api/lessons')).map(fromBackend);
  await sleep(500);
  return [...getDemoDrafts().filter(lesson => lesson.authorId === teacherId), ...getLessonsByTeacher(teacherId)];
}

export async function getAllLessons(): Promise<Lesson[]> {
  await sleep(400);
  return [...DEMO_LESSONS, ...getDemoDrafts()];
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
  languageId: LanguageId;
  authorId?: string;
}

/**
 * Generate a server-backed Santali draft or a simulated demo lesson.
 */
export async function generateLesson(
  input: GenerateLessonInput,
  onProgress?: (step: string, progress: number) => void,
): Promise<Lesson> {
  if (!IS_MOCK_MODE) {
    const outcome = LEARNING_OUTCOMES.find(item => item.id === input.learningOutcomeId);
    if (!outcome) throw new Error('Unknown learning outcome.');
    onProgress?.('Generating a Santali lesson draft...', 25);
    const lesson = await backendJson<BackendLesson>('/api/lessons/generate', 'POST', {
      grade: input.grade,
      domain: input.domain,
      outcome_id: outcome.id,
      learning_outcome: `${outcome.title}: ${outcome.description}`,
      language: input.languageId,
    });
    onProgress?.('Draft ready', 100);
    return fromBackend(lesson);
  }
  if (!isSupportedLanguage(input.languageId)) throw new Error('Only Santali lessons are supported.');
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

  const outcome = LEARNING_OUTCOMES.find(l => l.id === input.learningOutcomeId);
  if (!outcome) throw new Error('Unknown learning outcome');
  const lesson: Lesson = {
    ...(matchingLesson ?? DEMO_LESSONS[0]),
    id: crypto.randomUUID(),
    title: matchingLesson?.title ?? `${outcome.title} (Demo draft)`,
    sections: matchingLesson?.sections ?? [{ id: crypto.randomUUID(), type: 'objective', title: 'Learning objective', content: '[DEMO] Santali lesson text is available through the live generator. Have a fluent educator review it before class.', order: 1 }],
    authorId: input.authorId ?? 'teacher_01',
    learningOutcomeId: input.learningOutcomeId,
    grade: input.grade,
    domain: input.domain,
    languageId: input.languageId,
    status: 'draft',
    syncStatus: 'pending',
    isOfflineAvailable: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  try {
    localStorage.setItem(DEMO_DRAFTS_KEY, JSON.stringify([lesson, ...getDemoDrafts()]));
  } catch {
    throw new Error('Could not save the demo draft. Allow browser storage or free up space and try again.');
  }
  return lesson;
}

// --------------------------------------------------
// Offline operations (delegates to IndexedDB)
// --------------------------------------------------

export { saveLessonOffline, getOfflineLessons, getOfflineLesson };
