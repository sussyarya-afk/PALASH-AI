import type { Language } from '@/types';

export const LANGUAGES: Language[] = [
  {
    id: 'en',
    name: 'English',
    nativeName: 'English',
    script: 'latin',
    rtl: false,
  },
  {
    id: 'mr',
    name: 'Marathi',
    nativeName: 'मराठी',
    script: 'devanagari',
    rtl: false,
  },
  {
    id: 'sat',
    name: 'Santali',
    nativeName: 'Santali',
    script: 'ol_chiki',
    rtl: false,
  },
];

export const LANGUAGE_MAP = Object.fromEntries(
  LANGUAGES.map((l) => [l.id, l]),
) as Record<string, Language>;

export function getLanguage(id: string): Language {
  return LANGUAGE_MAP[id] ?? LANGUAGES[0];
}
