import type { LearningOutcome } from '@/types';

/**
 * NIPUN/FLN Learning Outcomes — Seed data
 * These are representative outcomes aligned with NIPUN Bharat targets.
 */
export const LEARNING_OUTCOMES: LearningOutcome[] = [
  // ── Grade 1 Literacy ──
  {
    id: 'lo_lit_1_01',
    code: 'LIT-G1-01',
    title: 'Letter Recognition',
    description: 'Student can identify and name all letters of the alphabet (vowels and consonants).',
    grade: 1,
    domain: 'literacy',
    competencyIndicators: [
      'Recognizes all vowel letters',
      'Recognizes all consonant letters',
      'Names letters when shown',
    ],
    tags: ['letters', 'phonics', 'recognition'],
  },
  {
    id: 'lo_lit_1_02',
    code: 'LIT-G1-02',
    title: 'Simple Word Reading',
    description: 'Student can read simple 2–3 letter words in mother tongue.',
    grade: 1,
    domain: 'literacy',
    competencyIndicators: [
      'Reads 2-letter words',
      'Reads 3-letter words',
      'Reads with correct pronunciation',
    ],
    tags: ['reading', 'words', 'decoding'],
  },
  // ── Grade 2 Literacy ──
  {
    id: 'lo_lit_2_01',
    code: 'LIT-G2-01',
    title: 'Sentence Reading',
    description: 'Student can read simple sentences and understand their meaning.',
    grade: 2,
    domain: 'literacy',
    competencyIndicators: [
      'Reads simple sentences fluently',
      'Understands sentence meaning',
      'Answers comprehension questions',
    ],
    tags: ['reading', 'comprehension', 'sentences'],
  },
  {
    id: 'lo_lit_2_02',
    code: 'LIT-G2-02',
    title: 'Story Reading',
    description: 'Student can read a short story (at least 60 words per minute) and answer questions.',
    grade: 2,
    domain: 'literacy',
    competencyIndicators: [
      'Reads 60 wpm with accuracy',
      'Identifies main characters',
      'Answers who/what/where questions',
    ],
    tags: ['reading', 'fluency', 'comprehension'],
  },
  // ── Grade 1 Numeracy ──
  {
    id: 'lo_num_1_01',
    code: 'NUM-G1-01',
    title: 'Number Recognition 1–10',
    description: 'Student can recognize and name numbers from 1 to 10.',
    grade: 1,
    domain: 'numeracy',
    competencyIndicators: [
      'Identifies numbers 1–10 by sight',
      'Names numbers when shown',
      'Counts objects up to 10',
    ],
    tags: ['numbers', 'counting', 'recognition'],
  },
  {
    id: 'lo_num_1_02',
    code: 'NUM-G1-02',
    title: 'Counting & Cardinality',
    description: 'Student understands one-to-one correspondence while counting objects.',
    grade: 1,
    domain: 'numeracy',
    competencyIndicators: [
      'Counts objects 1–20 with one-to-one mapping',
      'Says total count (cardinality)',
      'Compares small quantities',
    ],
    tags: ['counting', 'cardinality', 'objects'],
  },
  // ── Grade 2 Numeracy ──
  {
    id: 'lo_num_2_01',
    code: 'NUM-G2-01',
    title: 'Number Recognition 1–20',
    description: 'Student can recognize, read, and write numbers from 1 to 20.',
    grade: 2,
    domain: 'numeracy',
    competencyIndicators: [
      'Reads numbers 1–20',
      'Writes numbers 1–20',
      'Orders numbers 1–20',
    ],
    tags: ['numbers', 'writing', 'ordering'],
  },
  {
    id: 'lo_num_2_02',
    code: 'NUM-G2-02',
    title: 'Simple Addition',
    description: 'Student can perform single-digit addition with sums up to 20.',
    grade: 2,
    domain: 'numeracy',
    competencyIndicators: [
      'Adds single-digit numbers',
      'Recognizes addition symbol',
      'Solves word problems with addition',
    ],
    tags: ['addition', 'arithmetic', 'operations'],
  },
  // ── Grade 3 Numeracy ──
  {
    id: 'lo_num_3_01',
    code: 'NUM-G3-01',
    title: 'Two-Digit Addition & Subtraction',
    description: 'Student can add and subtract two-digit numbers with and without regrouping.',
    grade: 3,
    domain: 'numeracy',
    competencyIndicators: [
      'Adds two-digit numbers',
      'Subtracts two-digit numbers',
      'Solves simple word problems',
    ],
    tags: ['addition', 'subtraction', 'two-digit'],
  },
  // ── Grade 3 Literacy ──
  {
    id: 'lo_lit_3_01',
    code: 'LIT-G3-01',
    title: 'Paragraph Reading & Comprehension',
    description: 'Student reads grade-level text with fluency and answers inferential questions.',
    grade: 3,
    domain: 'literacy',
    competencyIndicators: [
      'Reads 80+ wpm accurately',
      'Understands main idea',
      'Makes simple inferences',
    ],
    tags: ['reading', 'comprehension', 'inference'],
  },
];

export const LEARNING_OUTCOME_MAP = Object.fromEntries(
  LEARNING_OUTCOMES.map((lo) => [lo.id, lo]),
);

export function getLearningOutcomesByGradeAndDomain(
  grade: number,
  domain: 'literacy' | 'numeracy',
): LearningOutcome[] {
  return LEARNING_OUTCOMES.filter(
    (lo) => lo.grade === grade && lo.domain === domain,
  );
}

export function getLearningOutcome(id: string): LearningOutcome | undefined {
  return LEARNING_OUTCOME_MAP[id];
}
