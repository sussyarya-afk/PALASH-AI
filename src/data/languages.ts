import type { Language } from '@/types';

export const LANGUAGES: Language[] = [
  {
    id: 'sat',
    name: 'Santali',
    nativeName: 'ᱥᱟᱱᱛᱟᱲᱤ',
    script: 'ol_chiki',
    rtl: false,
  },
];

export const LANGUAGE_MAP = Object.fromEntries(
  LANGUAGES.map((l) => [l.id, l]),
) as Record<string, Language>;

export function isSupportedLanguage(id: string): id is Language['id'] {
  return Object.prototype.hasOwnProperty.call(LANGUAGE_MAP, id);
}

export function getLanguage(id: string): Language {
  return isSupportedLanguage(id) ? LANGUAGE_MAP[id] : LANGUAGES[0];
}
