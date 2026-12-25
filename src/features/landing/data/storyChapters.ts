import type { StoryChapter } from '../types/landing.types';

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'beginning',
    number: '01',
    label: '01 — THE BEGINNING',
    eyebrow: 'THE FUTURE OF INCLUSIVE EDUCATION',
    title: 'Every village.\nEvery child.',
    highlight: 'Every possibility.',
    description:
      'Bringing intelligent, mother-tongue education to the places that need it most.',
    start: 0,
    end: 0.2,
    align: 'left',
    isOpening: true,
  },
  {
    id: 'build',
    number: '02',
    label: '02 / BUILD',
    title: 'Building more than a school.',
    description:
      "Creating a future where geography, language and opportunity no longer define a child's education.",
    start: 0.2,
    end: 0.45,
    align: 'bottom-left',
  },
  {
    id: 'transform',
    number: '03',
    label: '03 / TRANSFORM',
    title: 'Where tradition meets intelligence.',
    description:
      'Connecting rural classrooms with AI-powered, accessible and personalized learning.',
    start: 0.45,
    end: 0.7,
    align: 'left',
  },
  {
    id: 'empower',
    number: '04',
    label: '04 / EMPOWER',
    title: 'Learn in the language you call home.',
    description:
      'Meaningful learning begins when every child can understand, participate and grow in their own mother tongue.',
    start: 0.7,
    end: 0.88,
    align: 'bottom-left',
  },
  {
    id: 'future',
    number: '05',
    label: '05 / THE FUTURE',
    title: 'The future of education begins with understanding.',
    description:
      "Empowering teachers. Connecting languages. Unlocking every child's potential.",
    start: 0.88,
    end: 1.0,
    align: 'center',
    isClosing: true,
  },
];
