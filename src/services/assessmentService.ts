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
  ActivityQuestion,
  AssessmentAttempt,
  AssessmentResult,
} from '@/types';

// --------------------------------------------------
// Mastery Configuration
// --------------------------------------------------
export const MASTERY_THRESHOLD = 80; // %

// --------------------------------------------------
// Mock Assessment Questions
// --------------------------------------------------

const MARATHI_NUMERACY_QUESTIONS: ActivityQuestion[] = [
  {
    id: 'q_num_mr_01',
    type: 'image_choice',
    prompt: 'खालील चित्रात किती सफरचंद आहेत?',
    objectCount: 7,
    options: [
      { id: 'opt_01a', label: '५', isCorrect: false },
      { id: 'opt_01b', label: '७', isCorrect: true },
      { id: 'opt_01c', label: '९', isCorrect: false },
      { id: 'opt_01d', label: '१०', isCorrect: false },
    ],
    explanation: 'सफरचंदे मोजा: १, २, ३, ४, ५, ६, ७ — सात सफरचंद आहेत.',
    difficultyLevel: 1,
  },
  {
    id: 'q_num_mr_02',
    type: 'multiple_choice',
    prompt: 'कोणती संख्या १५ नंतर येते?',
    options: [
      { id: 'opt_02a', label: '१४', isCorrect: false },
      { id: 'opt_02b', label: '१५', isCorrect: false },
      { id: 'opt_02c', label: '१६', isCorrect: true },
      { id: 'opt_02d', label: '१७', isCorrect: false },
    ],
    explanation: '१५ नंतर १६ येतो.',
    difficultyLevel: 1,
  },
  {
    id: 'q_num_mr_03',
    type: 'multiple_choice',
    prompt: 'खालीलपैकी कोणती संख्या सर्वात मोठी आहे?',
    options: [
      { id: 'opt_03a', label: '१२', isCorrect: false },
      { id: 'opt_03b', label: '१८', isCorrect: true },
      { id: 'opt_03c', label: '९', isCorrect: false },
      { id: 'opt_03d', label: '१५', isCorrect: false },
    ],
    explanation: '१८ हे १२, ९ आणि १५ पेक्षा मोठे आहे.',
    difficultyLevel: 2,
  },
  {
    id: 'q_num_mr_04',
    type: 'image_choice',
    prompt: 'खालील चित्रात किती तारे आहेत?',
    objectCount: 12,
    options: [
      { id: 'opt_04a', label: '१०', isCorrect: false },
      { id: 'opt_04b', label: '११', isCorrect: false },
      { id: 'opt_04c', label: '१२', isCorrect: true },
      { id: 'opt_04d', label: '१३', isCorrect: false },
    ],
    explanation: 'तारे मोजा: बारा तारे आहेत.',
    difficultyLevel: 2,
  },
  {
    id: 'q_num_mr_05',
    type: 'multiple_choice',
    prompt: '२० पूर्वीची संख्या कोणती?',
    options: [
      { id: 'opt_05a', label: '१७', isCorrect: false },
      { id: 'opt_05b', label: '१८', isCorrect: false },
      { id: 'opt_05c', label: '१९', isCorrect: true },
      { id: 'opt_05d', label: '२१', isCorrect: false },
    ],
    explanation: '२० पूर्वी १९ येतो.',
    difficultyLevel: 1,
  },
];

const MARATHI_NUMERACY_REMEDIAL_QUESTIONS: ActivityQuestion[] = [
  {
    id: 'q_rem_mr_01',
    type: 'image_choice',
    prompt: 'किती फुले आहेत?',
    objectCount: 3,
    options: [
      { id: 'opt_r01a', label: '२', isCorrect: false },
      { id: 'opt_r01b', label: '३', isCorrect: true },
      { id: 'opt_r01c', label: '४', isCorrect: false },
      { id: 'opt_r01d', label: '५', isCorrect: false },
    ],
    explanation: 'तीन फुले आहेत: १, २, ३.',
    difficultyLevel: 1,
  },
  {
    id: 'q_rem_mr_02',
    type: 'multiple_choice',
    prompt: '५ नंतर कोणती संख्या येते?',
    options: [
      { id: 'opt_r02a', label: '४', isCorrect: false },
      { id: 'opt_r02b', label: '५', isCorrect: false },
      { id: 'opt_r02c', label: '६', isCorrect: true },
      { id: 'opt_r02d', label: '७', isCorrect: false },
    ],
    explanation: '५ नंतर ६ येतो.',
    difficultyLevel: 1,
  },
  {
    id: 'q_rem_mr_03',
    type: 'image_choice',
    prompt: 'किती पक्षी आहेत?',
    objectCount: 8,
    options: [
      { id: 'opt_r03a', label: '६', isCorrect: false },
      { id: 'opt_r03b', label: '७', isCorrect: false },
      { id: 'opt_r03c', label: '८', isCorrect: true },
      { id: 'opt_r03d', label: '९', isCorrect: false },
    ],
    explanation: 'आठ पक्षी आहेत.',
    difficultyLevel: 1,
  },
];

// --------------------------------------------------
// Public API
// --------------------------------------------------

export async function getAssessment(lessonId: string): Promise<Activity> {
  await sleep(400);

  return {
    id: `assessment_${lessonId}`,
    lessonId,
    title: 'मूल्यमापन — संख्या ओळखूया १ ते २०',
    instructions: 'प्रत्येक प्रश्नाचे उत्तर द्या. तुमच्याकडे पुरेसा वेळ आहे.',
    questions: MARATHI_NUMERACY_QUESTIONS,
    languageId: 'mr',
    isRemedial: false,
  };
}

export async function getRemedialActivity(lessonId: string): Promise<Activity> {
  await sleep(400);

  return {
    id: `remedial_${lessonId}`,
    lessonId,
    title: 'सुधारात्मक सराव — संख्या पुन्हा शिकूया',
    instructions: 'चला आणखी एकदा सराव करूया. सोप्या प्रश्नांपासून सुरुवात करूया.',
    questions: MARATHI_NUMERACY_REMEDIAL_QUESTIONS,
    languageId: 'mr',
    isRemedial: true,
  };
}

export async function getReassessment(lessonId: string): Promise<Activity> {
  await sleep(400);

  // Reassessment uses a mix of original + remedial questions
  return {
    id: `reassessment_${lessonId}`,
    lessonId,
    title: 'पुनर्मूल्यमापन — संख्या ओळखूया',
    instructions: 'आता पुन्हा एकदा परीक्षा द्या.',
    questions: [
      ...MARATHI_NUMERACY_REMEDIAL_QUESTIONS,
      MARATHI_NUMERACY_QUESTIONS[0],
      MARATHI_NUMERACY_QUESTIONS[1],
    ],
    languageId: 'mr',
    isRemedial: false,
  };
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
