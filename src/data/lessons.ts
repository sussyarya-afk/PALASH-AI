import type { Lesson } from '@/types';

/**
 * PALASH AI — Mock Lesson Data
 *
 * IMPORTANT NOTES:
 * - Marathi content uses standard written Marathi (Devanagari script).
 * - Santali content uses DEMO/PLACEHOLDER strings only.
 *   Do NOT treat Santali demo strings as linguistically validated.
 *   Real Santali content must be validated by a qualified speaker.
 */
export const DEMO_LESSONS: Lesson[] = [
  // ────────────────────────────────────────────────
  // Marathi | Grade 2 | Numeracy
  // LO: Number Recognition 1–20
  // ────────────────────────────────────────────────
  {
    id: 'lesson_mr_num_001',
    title: 'संख्या ओळखूया १ ते २०',
    languageId: 'mr',
    grade: 2,
    domain: 'numeracy',
    learningOutcomeId: 'lo_num_2_01',
    status: 'published',
    estimatedDuration: 30,
    authorId: 'teacher_01',
    syncStatus: 'synced',
    isOfflineAvailable: true,
    createdAt: '2024-09-01T08:00:00Z',
    updatedAt: '2024-09-05T10:00:00Z',
    sections: [
      {
        id: 'sec_001_01',
        type: 'introduction',
        title: 'परिचय',
        content: 'आज आपण १ ते २० पर्यंतच्या संख्या शिकणार आहोत. संख्या म्हणजे मोजणी करण्यासाठी वापरल्या जाणाऱ्या चिन्हे.',
        order: 1,
      },
      {
        id: 'sec_001_02',
        type: 'objective',
        title: 'शिकण्याचे उद्दिष्ट',
        content: 'या पाठाच्या शेवटी, तुम्ही १ ते २० पर्यंतच्या सर्व संख्या ओळखू शकाल, वाचू शकाल आणि लिहू शकाल.',
        order: 2,
      },
      {
        id: 'sec_001_03',
        type: 'explanation',
        title: 'स्पष्टीकरण',
        content: '१ पासून २० पर्यंत मोजूया: एक, दोन, तीन, चार, पाच, सहा, सात, आठ, नऊ, दहा... अकरा, बारा, तेरा, चौदा, पंधरा, सोळा, सतरा, अठरा, एकोणीस, वीस.',
        order: 3,
      },
      {
        id: 'sec_001_04',
        type: 'example',
        title: 'उदाहरण',
        content: '🍎🍎🍎 = तीन (३)\n🍎🍎🍎🍎🍎 = पाच (५)\n🍎🍎🍎🍎🍎🍎🍎🍎🍎🍎 = दहा (१०)',
        order: 4,
      },
      {
        id: 'sec_001_05',
        type: 'activity',
        title: 'क्रियाकलाप: योग्य संख्या निवडा',
        content: 'खालील चित्रात किती वस्तू आहेत? योग्य संख्या निवडा.',
        order: 5,
      },
      {
        id: 'sec_001_06',
        type: 'practice',
        title: 'सराव',
        content: 'आता आपण सराव करूया. खाली दिलेल्या संख्या वाचा आणि लिहा: ७, १२, १५, १८, २०',
        order: 6,
      },
      {
        id: 'sec_001_07',
        type: 'assessment',
        title: 'मूल्यमापन',
        content: 'पाठाच्या शेवटी एक छोटी परीक्षा घेण्यात येईल.',
        order: 7,
      },
    ],
  },

  // ────────────────────────────────────────────────
  // Marathi | Grade 1 | Numeracy
  // LO: Number Recognition 1–10
  // ────────────────────────────────────────────────
  {
    id: 'lesson_mr_num_002',
    title: 'संख्या शिकूया १ ते १०',
    languageId: 'mr',
    grade: 1,
    domain: 'numeracy',
    learningOutcomeId: 'lo_num_1_01',
    status: 'published',
    estimatedDuration: 25,
    authorId: 'teacher_01',
    syncStatus: 'synced',
    isOfflineAvailable: true,
    createdAt: '2024-08-20T08:00:00Z',
    updatedAt: '2024-08-25T10:00:00Z',
    sections: [
      {
        id: 'sec_002_01',
        type: 'introduction',
        title: 'परिचय',
        content: 'आपण आज १ ते १० संख्या शिकणार आहोत!',
        order: 1,
      },
      {
        id: 'sec_002_02',
        type: 'objective',
        title: 'उद्दिष्ट',
        content: '१ ते १० संख्या ओळखणे आणि मोजणे शिकणे.',
        order: 2,
      },
      {
        id: 'sec_002_03',
        type: 'explanation',
        title: 'स्पष्टीकरण',
        content: 'एक (१), दोन (२), तीन (३), चार (४), पाच (५), सहा (६), सात (७), आठ (८), नऊ (९), दहा (१०)',
        order: 3,
      },
    ],
  },

  // ────────────────────────────────────────────────
  // Marathi | Grade 2 | Literacy
  // LO: Sentence Reading
  // ────────────────────────────────────────────────
  {
    id: 'lesson_mr_lit_001',
    title: 'साधी वाक्ये वाचूया',
    languageId: 'mr',
    grade: 2,
    domain: 'literacy',
    learningOutcomeId: 'lo_lit_2_01',
    status: 'published',
    estimatedDuration: 35,
    authorId: 'teacher_01',
    syncStatus: 'pending',
    isOfflineAvailable: false,
    createdAt: '2024-09-10T08:00:00Z',
    updatedAt: '2024-09-12T10:00:00Z',
    sections: [
      {
        id: 'sec_003_01',
        type: 'introduction',
        title: 'परिचय',
        content: 'आज आपण साधी वाक्ये वाचायला शिकणार आहोत.',
        order: 1,
      },
      {
        id: 'sec_003_02',
        type: 'explanation',
        title: 'वाक्य म्हणजे काय?',
        content: 'वाक्य म्हणजे शब्दांचा समूह जो एक पूर्ण अर्थ देतो. उदा: "मी शाळेत जातो."',
        order: 2,
      },
    ],
  },

  // ────────────────────────────────────────────────
  // Marathi | Grade 3 | Numeracy
  // LO: Two-Digit Addition & Subtraction
  // ────────────────────────────────────────────────
  {
    id: 'lesson_mr_num_003',
    title: 'दोन अंकी बेरीज आणि वजाबाकी',
    languageId: 'mr',
    grade: 3,
    domain: 'numeracy',
    learningOutcomeId: 'lo_num_3_01',
    status: 'published',
    estimatedDuration: 40,
    authorId: 'teacher_01',
    syncStatus: 'synced',
    isOfflineAvailable: true,
    createdAt: '2024-09-15T08:00:00Z',
    updatedAt: '2024-09-18T10:00:00Z',
    sections: [
      {
        id: 'sec_004_01',
        type: 'introduction',
        title: 'परिचय',
        content: 'आज आपण दोन अंकी संख्यांची बेरीज आणि वजाबाकी शिकणार आहोत.',
        order: 1,
      },
    ],
  },

  // ────────────────────────────────────────────────
  // Marathi | Grade 1 | Literacy
  // LO: Letter Recognition
  // ────────────────────────────────────────────────
  {
    id: 'lesson_mr_lit_002',
    title: 'अक्षर ओळखूया',
    languageId: 'mr',
    grade: 1,
    domain: 'literacy',
    learningOutcomeId: 'lo_lit_1_01',
    status: 'published',
    estimatedDuration: 25,
    authorId: 'teacher_01',
    syncStatus: 'synced',
    isOfflineAvailable: true,
    createdAt: '2024-08-01T08:00:00Z',
    updatedAt: '2024-08-05T10:00:00Z',
    sections: [
      {
        id: 'sec_005_01',
        type: 'introduction',
        title: 'परिचय',
        content: 'आज आपण मराठी अक्षरे ओळखायला शिकणार आहोत.',
        order: 1,
      },
    ],
  },

  // ────────────────────────────────────────────────
  // Santali | Grade 2 | Numeracy
  // DEMO CONTENT — Not linguistically validated
  // ────────────────────────────────────────────────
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
