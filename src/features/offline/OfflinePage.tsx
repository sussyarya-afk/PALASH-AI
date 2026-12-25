import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import { getOfflineLessons, removeOfflineLesson } from '@/lib/indexedDB';
import type { Lesson } from '@/types';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export function OfflinePage() {
  const { user } = useAuth();
  const [lessons, setLessons] = useState<Lesson[] | null>(null);
  const [error, setError] = useState('');
  const [removing, setRemoving] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    void getOfflineLessons().then(rows => {
      if (active) setLessons(rows.filter(lesson => lesson.authorId === user?.id));
    }).catch(() => {
      if (active) setError('Could not open the offline library on this device.');
    });
    return () => { active = false; };
  }, [user?.id]);

  async function remove(id: string) {
    setRemoving(id);
    setError('');
    try {
      await removeOfflineLesson(id);
      setLessons(rows => rows?.filter(lesson => lesson.id !== id) ?? null);
    } catch {
      setError('Could not remove the download. Please try again.');
    } finally {
      setRemoving(null);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Offline Library</h1>
        <p className="mt-2 text-sm text-slate-600">Keep Palash AI open to use your downloads when the connection drops.</p>
      </div>
      <Card>
        <CardHeader><CardTitle>Downloaded lessons</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          {error && <p role="alert">{error}</p>}
          {!error && !lessons && <p role="status">Loading downloads…</p>}
          {lessons?.length === 0 && (
            <p>Save a lesson to this device from <Link className="text-brand-700 underline" to="/lessons">My Lessons</Link>.</p>
          )}
          {lessons?.map(lesson => (
            <div key={lesson.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 p-4">
              <div>
                <h2 className="font-semibold" lang="sat-Olck">{lesson.title}</h2>
                <p className="text-sm text-slate-500">{lesson.revision ? `Revision ${lesson.revision} · ` : ''}{lesson.offlineAudio ? 'Audio available' : 'Text only'}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link className="font-medium text-brand-700 underline" to={`/lessons/${lesson.id}?offline=1`}>Open saved lesson</Link>
                <Button type="button" variant="outline" disabled={removing !== null} onClick={() => void remove(lesson.id)}>
                  {removing === lesson.id ? 'Removing…' : 'Remove download'}
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
