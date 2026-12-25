import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { downloadNarration, getLesson, reviewLesson, saveLessonOffline } from '@/services/lessonService';
import { getOfflineLesson, removeOfflineLesson } from '@/lib/indexedDB';
import { useAuth } from '@/features/auth/AuthContext';
import { IS_MOCK_MODE } from '@/services/api';
import { LessonEditor } from './LessonEditor';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import type { Lesson, LessonDraftContent } from '@/types';

export function LessonDetailPage() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const offline = params.get('offline') === '1';
  return <LessonDetail key={`${id}-${offline}`} id={id ?? ''} offline={offline} />;
}

function LessonDetail({ id, offline }: { id: string; offline: boolean }) {
  const { user } = useAuth();
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [audioUrl, setAudioUrl] = useState('');
  const audio = lesson?.offlineAudio;

  useEffect(() => {
    if (!audio) return;
    const url = URL.createObjectURL(audio);
    queueMicrotask(() => setAudioUrl(url));
    return () => URL.revokeObjectURL(url);
  }, [audio]);

  useEffect(() => {
    let active = true;
    const load = offline ? getOfflineLesson(id).then(value => {
      if (!value || value.authorId !== user?.id) {
        throw new Error('This lesson is not saved on this device.');
      }
      return value;
    }) : getLesson(id, user?.id);
    void load.then(async value => {
      if (!active) return;
      setLesson(value);
      if (offline) return;
      const downloaded = await getOfflineLesson(id).catch(() => undefined);
      if (active && downloaded && downloaded.revision === value.revision && downloaded.authorId === value.authorId) {
        setSaved(true);
        if (downloaded.offlineAudio) setLesson({ ...value, offlineAudio: downloaded.offlineAudio });
      }
    }).catch((err: Error) => {
      if (active) setError(err.message);
    });
    return () => { active = false; };
  }, [id, offline, user?.id]);

  async function perform(action: () => Promise<void>) {
    setBusy(true);
    setError('');
    try {
      await action();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'The operation failed.');
    } finally {
      setBusy(false);
    }
  }

  if (!lesson) return <div role="status">{error || 'Loading lesson…'} <Link to="/lessons">Back to lessons</Link></div>;
  const reviewable = !offline && lesson.revision !== undefined && !!lesson.draftContent;
  const approved = lesson.status === 'published';
  return <div className="space-y-6">
    <Link to={offline ? '/offline' : '/lessons'} className="text-brand-600">{offline ? 'Back to offline library' : 'Back to lessons'}</Link>
    <h1 className="text-3xl font-bold dark:text-white">{lesson.title}</h1>
    <p className="text-slate-500">Grade {lesson.grade} · {lesson.domain}
      {lesson.revision !== undefined && ` · Revision ${lesson.revision} · ${approved ? 'Approved' : 'Draft'}`}
      {lesson.estimatedDuration > 0 && ` · ${lesson.estimatedDuration} minutes`}
    </p>
    {!offline && IS_MOCK_MODE && <p className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
      Demo lesson. To generate Santali narration, sign in with the configured teacher backend and approve a live lesson.
    </p>}
    {reviewable && !approved && !editing && <p className="text-sm text-slate-600">Approve this revision to generate narration.</p>}
    {!offline && !editing && <div className="flex flex-wrap gap-2">
      {reviewable && <Button variant="outline" disabled={busy} onClick={() => setEditing(true)}>Edit lesson</Button>}
      {reviewable && !approved && <Button disabled={busy} onClick={() => void perform(async () => {
        setLesson(await reviewLesson(lesson));
      })}>Approve revision</Button>}
      {(!reviewable || approved) && <Button variant="outline" disabled={busy || saved} onClick={() => void perform(async () => {
        await saveLessonOffline(lesson);
        setSaved(true);
      })}>{saved ? 'Saved to this device' : 'Save lesson text offline'}</Button>}
      {reviewable && approved && <Button disabled={busy || !!audio} onClick={() => void perform(async () => {
        const downloadable = { ...lesson, offlineAudio: await downloadNarration(lesson) };
        await saveLessonOffline(downloadable);
        setLesson(downloadable);
        setSaved(true);
      })}>{audio ? 'Narration saved' : 'Generate audio and save offline'}</Button>}
    </div>}
    {busy && <p role="status">Working…</p>}
    {error && <p role="alert">{error}</p>}
    {audio && audioUrl && <audio className="max-w-full" aria-label="Lesson narration" controls src={audioUrl} />}
    {editing && lesson.draftContent ? <LessonEditor initial={lesson.draftContent} busy={busy}
      onCancel={() => setEditing(false)} onSave={(content: LessonDraftContent) => void perform(async () => {
        const edited = await reviewLesson(lesson, content);
        setLesson(edited);
        setSaved(false);
        setEditing(false);
        await removeOfflineLesson(lesson.id);
      })} /> : lesson.sections.filter(section =>
        !lesson.draftContent || section.type !== 'assessment'
      ).map(section => (
        <Card key={section.id}>
          <CardHeader><CardTitle>{section.title}</CardTitle></CardHeader>
          <CardContent lang="sat-Olck" className="whitespace-pre-wrap dark:text-slate-200">{section.content}</CardContent>
        </Card>
      ))}
    {!editing && lesson.draftContent && <Card>
      <CardHeader><CardTitle>Teacher-led quiz</CardTitle></CardHeader>
      <CardContent>
        <ol className="list-decimal space-y-4 ps-6">
          {lesson.draftContent.quiz.map((item, index) => <li key={index}>
            <p lang="sat-Olck">{item.question}</p>
            <details className="mt-2">
              <summary className="cursor-pointer font-medium text-brand-700">Show answer to question {index + 1}</summary>
              <p lang="sat-Olck" className="mt-2">{item.answer}</p>
            </details>
          </li>)}
        </ol>
      </CardContent>
    </Card>}
  </div>;
}
