import type { Lesson } from '@/types';

/**
 * PALASH AI — Mock Lesson Data
 *
 * IMPORTANT NOTES:
 * - Santali content uses DEMO/PLACEHOLDER strings only.
 *   Do NOT treat Santali demo strings as linguistically validated.
 *   Real Santali content must be validated by a qualified speaker.
 */
export const DEMO_LESSONS: Lesson[] = [
  {
    id: 'lesson_sat_num_001',
    title: 'Counting Numbers 1–10 [Demo]',
    languageId: 'sat',
    grade: 2,
    domain: 'numeracy',
    learningOutcomeId: 'lo_num_2_01',
    status: 'draft',
    estimatedDuration: 30,
    authorId: 'teacher_02',
    syncStatus: 'offline',
    isOfflineAvailable: false,
    createdAt: '2024-09-20T08:00:00Z',
    updatedAt: '2024-09-20T08:00:00Z',
    sections: [
      {
        id: 'sec_sat_01',
        type: 'introduction',
        title: 'Introduction [Demo]',
        content:
          '[DEMO — Santali content placeholder]\nThis lesson will teach counting numbers 1–10 in Santali. Real Santali content must be validated by a qualified Santali-speaking educator.',
        order: 1,
      },
    ],
  },
];

export const LESSON_MAP = Object.fromEntries(
  DEMO_LESSONS.map((l) => [l.id, l]),
);

export function getLesson(id: string): Lesson | undefined {
  return LESSON_MAP[id];
}

export function getLessonsByTeacher(teacherId: string): Lesson[] {
  return DEMO_LESSONS.filter((l) => l.authorId === teacherId);
}
