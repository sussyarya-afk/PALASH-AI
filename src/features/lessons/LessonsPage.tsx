import React, { useEffect, useState } from 'react';
import { BookOpen, Plus, Search, Filter } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { useNavigate } from 'react-router-dom';
import { getLessons } from '@/services/lessonService';
import { useAuth } from '@/features/auth/AuthContext';
import type { Lesson } from '@/types';
import { IS_MOCK_MODE } from '@/services/api';

export function LessonsPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [query, setQuery] = useState('');
  const [published, setPublished] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    if (user) void getLessons(user.id).then(data => {
      if (active) setLessons(data);
    }).catch((err: Error) => {
      if (active) setError(err.message);
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, [user]);
  const visibleLessons = lessons.filter(lesson => lesson.title.toLowerCase().includes(query.toLowerCase()) && (!published || lesson.status === 'published'));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Lessons</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Manage and create educational content.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" aria-pressed={published} onClick={() => setPublished(!published)} className="flex items-center gap-2">
            <Filter className="w-4 h-4" /> {published ? (IS_MOCK_MODE ? 'Published only' : 'Approved only') : 'All statuses'}
          </Button>
          <Button onClick={() => navigate('/lessons/create')} className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white">
            <Plus className="w-4 h-4" /> New Lesson
          </Button>
        </div>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <Input placeholder="Search lessons..." value={query} onChange={e => setQuery(e.target.value)} className="pl-10 max-w-md bg-white dark:bg-slate-900" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleLessons.map((lesson) => (
          <Card key={lesson.id} className="hover:shadow-md transition-shadow group">
            <CardHeader className="pb-4">
              <div className="flex justify-between items-start mb-2">
                <Badge variant="secondary" className="bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400">
                  Grade {lesson.grade}
                </Badge>
                <Badge variant="outline" className={lesson.status === 'published' ? 'text-green-600 border-green-200 bg-green-50' : 'text-slate-500'}>
                  {!IS_MOCK_MODE && lesson.status === 'published' ? 'approved' : lesson.status}
                </Badge>
              </div>
              <CardTitle className="text-lg group-hover:text-indigo-600 transition-colors">
                {lesson.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-500 mb-4 line-clamp-2">
                {lesson.domain} · {lesson.languageId.toUpperCase()}
              </p>
              <div className="flex items-center text-xs text-slate-400 gap-2">
                <BookOpen className="w-4 h-4" />
                <span>{lesson.sections.length} sections · {lesson.estimatedDuration} mins</span>
              </div>
              <Button variant="outline" className="mt-4" onClick={() => navigate(`/lessons/${lesson.id}`)}>Open lesson</Button>
            </CardContent>
          </Card>
        ))}
        {error && <p role="alert">{error}</p>}
        {loading && <p role="status">Loading lessons…</p>}
        {!error && !loading && !visibleLessons.length && <p className="text-slate-500">No matching lessons.</p>}
      </div>
    </div>
  );
}
