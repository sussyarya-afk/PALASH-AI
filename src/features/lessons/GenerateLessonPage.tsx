import React, { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { generateLesson, type GenerateLessonInput } from '@/services/lessonService';
import type { Lesson } from '@/types';
import { Loader2, CheckCircle2 } from 'lucide-react';
import { IS_MOCK_MODE } from '@/services/api';

export function GenerateLessonPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('Initializing AI pipeline...');
  const [isComplete, setIsComplete] = useState(false);
  const [failed, setFailed] = useState(false);
  const [generatedLesson, setGeneratedLesson] = useState<Lesson | null>(null);
  const generation = useRef<{ input: GenerateLessonInput; promise: Promise<Lesson> } | null>(null);

  const input = location.state as GenerateLessonInput;

  useEffect(() => {
    if (!input) {
      navigate('/lessons/create', { replace: true });
      return;
    }

    let isMounted = true;

    if (generation.current?.input !== input) {
      generation.current = {
        input,
        promise: generateLesson(input, (step, p) => {
          setStatusText(step);
          setProgress(p);
        }),
      };
    }
    generation.current.promise
      .then((lesson) => {
        if (isMounted) {
          setGeneratedLesson(lesson);
          setIsComplete(true);
        }
      })
      .catch((err) => {
        console.error('Failed to generate lesson', err);
        if (isMounted) {
          setStatusText(err instanceof Error ? err.message : 'Failed to generate lesson.');
          setFailed(true);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [input, navigate]);

  return (
    <div className="max-w-2xl mx-auto mt-20">
      <Card className="text-center p-8 border-none shadow-xl bg-white/80 backdrop-blur-sm">
        <CardContent className="space-y-8 pt-6">
          {failed ? (
            <div role="alert" className="space-y-4">
              <p>{statusText}</p>
              <Button onClick={() => navigate('/lessons/create')}>Try again</Button>
            </div>
          ) : !isComplete ? (
            <>
              <div className="flex justify-center mb-8">
                <div className="relative">
                  <Loader2 className="h-16 w-16 animate-spin text-primary-600" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-xs font-semibold text-primary-800">{progress}%</span>
                  </div>
                </div>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Generating Lesson</h2>
                <p className="text-gray-500 animate-pulse">{statusText}</p>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-8 overflow-hidden">
                <div
                  className="bg-primary-600 h-2 rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </>
          ) : (
            <div className="animate-in zoom-in duration-500">
              <div className="flex justify-center mb-6">
                <div className="h-20 w-20 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="h-10 w-10 text-green-600" />
                </div>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Lesson Ready!</h2>
              <p className="text-gray-600 mb-8">
                {IS_MOCK_MODE ? 'A simulated lesson draft is ready.' : 'Your Santali draft is ready for teacher review.'}
              </p>
              <div className="flex gap-4 justify-center">
                <Button variant="outline" onClick={() => navigate('/dashboard', { replace: true })}>
                  Back to Dashboard
                </Button>
                <Button onClick={() => navigate(`/lessons/${generatedLesson?.id}`, { replace: true })}>
                  Preview Lesson
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
