/**
 * PALASH AI — Translation Service (Mock)
 *
 * Provides content translation between languages.
 * Future: integrates with AI4Bharat IndicTrans2 API.
 *
 * IMPORTANT: This is NOT a real translation engine.
 * Returned strings are pre-written demo content only.
 */
import { sleep } from '@/lib/utils';
import type { LanguageId } from '@/types';

export interface TranslationRequest {
  text: string;
  sourceLanguage: LanguageId;
  targetLanguage: LanguageId;
}

export interface TranslationResult {
  translatedText: string;
  sourceLanguage: LanguageId;
  targetLanguage: LanguageId;
  isDemo: boolean;
  warning?: string;
}

/**
 * MOCK translation function.
 * Returns demo content — not real AI translation.
 *
 * Future: POST /api/translate with IndicTrans2 backend.
 */
export async function translateContent(
  request: TranslationRequest,
): Promise<TranslationResult> {
  await sleep(600); // simulate API latency

  // If same language, return original
  if (request.sourceLanguage === request.targetLanguage) {
    return {
      translatedText: request.text,
      sourceLanguage: request.sourceLanguage,
      targetLanguage: request.targetLanguage,
      isDemo: false,
    };
  }

  return {
    translatedText: `[DEMO TRANSLATION — ${request.targetLanguage.toUpperCase()}]\n${request.text}`,
    sourceLanguage: request.sourceLanguage,
    targetLanguage: request.targetLanguage,
    isDemo: true,
    warning:
      'This is a demo placeholder. Real translation will use AI4Bharat IndicTrans2 via the FastAPI backend.',
  };
}

/**
 * Get available UI language labels for a given language.
 * Centralized UI string registry (ready for i18n expansion).
 */
export const UI_STRINGS: Record<LanguageId, Record<string, string>> = {
  en: {
    dashboard: 'Dashboard',
    lessons: 'Lessons',
    students: 'Students',
    progress: 'Progress',
    settings: 'Settings',
    offline: 'Offline Library',
    createLesson: 'Create Lesson',
    logout: 'Logout',
    mastered: 'Mastered',
    needsSupport: 'Needs Support',
    inProgress: 'In Progress',
    notStarted: 'Not Started',
  },
  mr: {
    dashboard: 'डॅशबोर्ड',
    lessons: 'धडे',
    students: 'विद्यार्थी',
    progress: 'प्रगती',
    settings: 'सेटिंग्ज',
    offline: 'ऑफलाइन लायब्ररी',
    createLesson: 'धडा तयार करा',
    logout: 'लॉग आउट',
    mastered: 'शिकले',
    needsSupport: 'मदत हवी',
    inProgress: 'शिकत आहे',
    notStarted: 'सुरुवात नाही',
  },
  sat: {
    dashboard: 'Dashboard',
    lessons: 'Lessons [Demo]',
    students: 'Students [Demo]',
    progress: 'Progress [Demo]',
    settings: 'Settings',
    offline: 'Offline Library',
    createLesson: 'Create Lesson',
    logout: 'Logout',
    mastered: 'Mastered [Demo]',
    needsSupport: 'Needs Support [Demo]',
    inProgress: 'In Progress [Demo]',
    notStarted: 'Not Started [Demo]',
  },
};
