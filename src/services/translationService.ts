/**
 * Santali-only content and interface label helpers.
 */
import { isSupportedLanguage } from '@/data/languages';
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
 * Preserve text already in the supported lesson language.
 */
export async function translateContent(
  request: TranslationRequest,
): Promise<TranslationResult> {
  if (!isSupportedLanguage(request.sourceLanguage) || !isSupportedLanguage(request.targetLanguage)) {
    throw new Error('Only Santali lesson content is supported.');
  }

  return {
    translatedText: request.text,
    sourceLanguage: request.sourceLanguage,
    targetLanguage: request.targetLanguage,
    isDemo: false,
  };
}

/**
 * Get available UI language labels for a given language.
 * Centralized UI string registry (ready for i18n expansion).
 */
export const UI_STRINGS: Record<LanguageId, Record<string, string>> = {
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
