/**
 * PALASH AI — IndexedDB service
 *
 * Architecture ready for future backend sync.
 * Uses the `idb` library for a clean Promise-based API.
 */
import { isSupportedLanguage } from '@/data/languages';
import { openDB, type IDBPDatabase } from 'idb';
import type { Lesson, AssessmentResult, StudentProgress, SyncQueueItem } from '@/types';

const DB_NAME = 'palash-ai-db';
const DB_VERSION = 1;

type PalashDB = {
  lessons: {
    key: string;
    value: Lesson;
    indexes: { 'by-language': string; 'by-grade': number };
  };
  assessmentResults: {
    key: string;
    value: AssessmentResult;
    indexes: { 'by-student': string };
  };
  studentProgress: {
    key: string;
    value: StudentProgress;
    indexes: { 'by-student': string };
  };
  syncQueue: {
    key: string;
    value: SyncQueueItem;
  };
};

let dbInstance: IDBPDatabase<PalashDB> | null = null;

async function getDB(): Promise<IDBPDatabase<PalashDB>> {
  if (dbInstance) return dbInstance;

  dbInstance = await openDB<PalashDB>(DB_NAME, DB_VERSION, {
    upgrade(db) {
      // Lessons store
      if (!db.objectStoreNames.contains('lessons')) {
        const lessonStore = db.createObjectStore('lessons', { keyPath: 'id' });
        lessonStore.createIndex('by-language', 'languageId');
        lessonStore.createIndex('by-grade', 'grade');
      }

      // Assessment results store
      if (!db.objectStoreNames.contains('assessmentResults')) {
        const resultStore = db.createObjectStore('assessmentResults', {
          keyPath: 'id',
        });
        resultStore.createIndex('by-student', 'studentId');
      }

      // Student progress store
      if (!db.objectStoreNames.contains('studentProgress')) {
        const progressStore = db.createObjectStore('studentProgress', {
          keyPath: 'studentId',
        });
        progressStore.createIndex('by-student', 'studentId');
      }

      // Sync queue store
      if (!db.objectStoreNames.contains('syncQueue')) {
        db.createObjectStore('syncQueue', { keyPath: 'id' });
      }
    },
  });

  return dbInstance;
}

// --------------------------------------------------
// Lesson operations
// --------------------------------------------------
export async function saveLessonOffline(lesson: Lesson): Promise<void> {
  const db = await getDB();
  await db.put('lessons', { ...lesson, isOfflineAvailable: true, syncStatus: 'synced' });
}

export async function getOfflineLessons(): Promise<Lesson[]> {
  const db = await getDB();
  return (await db.getAll('lessons')).filter(lesson => isSupportedLanguage(lesson.languageId));
}

export async function getOfflineLesson(id: string): Promise<Lesson | undefined> {
  const db = await getDB();
  const lesson = await db.get('lessons', id);
  return lesson && isSupportedLanguage(lesson.languageId) ? lesson : undefined;
}

export async function removeOfflineLesson(id: string): Promise<void> {
  const db = await getDB();
  await db.delete('lessons', id);
}

// --------------------------------------------------
// Progress operations
// --------------------------------------------------
export async function saveProgressOffline(progress: StudentProgress): Promise<void> {
  const db = await getDB();
  await db.put('studentProgress', progress);
}

export async function getOfflineProgress(studentId: string): Promise<StudentProgress[]> {
  const db = await getDB();
  return db.getAllFromIndex('studentProgress', 'by-student', studentId);
}

// --------------------------------------------------
// Assessment result operations
// --------------------------------------------------
export async function saveAssessmentResult(result: AssessmentResult): Promise<void> {
  const db = await getDB();
  await db.put('assessmentResults', result);
}

// --------------------------------------------------
// Sync queue operations
// --------------------------------------------------
export async function queueSync(item: SyncQueueItem): Promise<void> {
  const db = await getDB();
  await db.put('syncQueue', item);
}

export async function getPendingSyncItems(): Promise<SyncQueueItem[]> {
  const db = await getDB();
  return db.getAll('syncQueue');
}

export async function removeSyncItem(id: string): Promise<void> {
  const db = await getDB();
  await db.delete('syncQueue', id);
}

export async function clearSyncQueue(): Promise<void> {
  const db = await getDB();
  await db.clear('syncQueue');
}
