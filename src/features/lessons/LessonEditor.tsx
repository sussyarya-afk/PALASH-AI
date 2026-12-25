import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import type { LessonDraftContent } from '@/types';

const fields = [
  ['objectives', 'Learning objective'],
  ['steps', 'Lesson step'],
  ['activities', 'Practice activity'],
] as const;
const input = 'w-full rounded-md border border-slate-300 px-3 py-2 dark:bg-slate-900 dark:text-white';

export function LessonEditor({ initial, busy, onSave, onCancel }: {
  initial: LessonDraftContent;
  busy: boolean;
  onSave: (draft: LessonDraftContent) => void;
  onCancel: () => void;
}) {
  const [draft, setDraft] = useState(initial);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSave(draft);
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <fieldset disabled={busy} className="space-y-4">
        <label className="block">Title
          <input className={input} required maxLength={180} value={draft.title}
            onChange={event => setDraft({ ...draft, title: event.target.value })} />
        </label>
        {fields.map(([key, label]) => draft[key].map((value, index) => (
          <label key={`${key}-${index}`} className="block">{label} {index + 1}
            <textarea className={input} required maxLength={1200} value={value}
              onChange={event => setDraft({
                ...draft,
                [key]: draft[key].map((entry, i) => i === index ? event.target.value : entry),
              })} />
          </label>
        )))}
        {draft.quiz.map((item, index) => (
          <fieldset key={index} className="space-y-2">
            <legend>Quiz question {index + 1}</legend>
            {(['question', 'answer'] as const).map(key => (
              <label key={key} className="block">{key === 'question' ? 'Question' : 'Answer'}
                <textarea className={input} required maxLength={1200} value={item[key]}
                  onChange={event => setDraft({
                    ...draft,
                    quiz: draft.quiz.map((entry, i) => i === index ? { ...entry, [key]: event.target.value } : entry),
                  })} />
              </label>
            ))}
          </fieldset>
        ))}
        <div className="flex flex-wrap gap-2">
          <Button type="submit">Save new revision</Button>
          <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
        </div>
      </fieldset>
    </form>
  );
}
