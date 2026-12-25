/**
 * PALASH AI — Assessment Service (Mock)
 *
 * Handles assessment questions, submission, mastery calculation,
 * and remedial activity retrieval.
 *
 * Future: delegates to FastAPI /api/assessments/* endpoints.
 */
import { sleep, calculateMasteryPercentage, isMastered } from '@/lib/utils';
import { saveAssessmentResult } from '@/lib/indexedDB';
import type {
  Activity,
  AssessmentAttempt,
  AssessmentResult,
} from '@/types';

// --------------------------------------------------
// Mastery Configuration
// --------------------------------------------------
export const MASTERY_THRESHOLD = 80; // %

// Verified Santali assessment content will be added separately.
const SANTALI_ASSESSMENT_UNAVAILABLE = 'The demo has no reviewed Santali assessment content.';

export async function getAssessment(_lessonId: string): Promise<Activity> {
  throw new Error(SANTALI_ASSESSMENT_UNAVAILABLE);
}

export async function getRemedialActivity(_lessonId: string): Promise<Activity> {
  throw new Error(SANTALI_ASSESSMENT_UNAVAILABLE);
}

export async function getReassessment(_lessonId: string): Promise<Activity> {
  throw new Error(SANTALI_ASSESSMENT_UNAVAILABLE);
}

export async function submitAssessment(
  assessmentId: string,
  studentId: string,
  lessonId: string,
  learningOutcomeId: string,
  attempts: AssessmentAttempt[],
  isRemedial: boolean,
): Promise<AssessmentResult> {
  await sleep(500);

  const correct = attempts.filter((a) => a.isCorrect).length;
  const score = calculateMasteryPercentage(correct, attempts.length);
  const mastered = isMastered(score, MASTERY_THRESHOLD);

  const result: AssessmentResult = {
    id: `result_${Date.now()}`,
    assessmentId,
    studentId,
    lessonId,
    learningOutcomeId,
    attempts,
    score,
    totalQuestions: attempts.length,
    correctAnswers: correct,
    isMastered: mastered,
    masteryThreshold: MASTERY_THRESHOLD,
    isRemedial,
    completedAt: new Date().toISOString(),
  };

  // Persist to IndexedDB for offline sync
  await saveAssessmentResult(result);

  return result;
}

export function calculateMastery(
  correct: number,
  total: number,
): { score: number; isMastered: boolean } {
  const score = calculateMasteryPercentage(correct, total);
  return { score, isMastered: isMastered(score, MASTERY_THRESHOLD) };
}
