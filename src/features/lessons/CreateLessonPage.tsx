import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { getLearningOutcomesByGradeAndDomain } from '@/data/curriculum';
import type { Grade, FLNDomain, LanguageId } from '@/types';
import { BookOpen, Hash, CheckCircle2 } from 'lucide-react';
import { useAuth } from '@/features/auth/AuthContext';

export function CreateLessonPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [grade, setGrade] = useState<Grade | null>(null);
  const [domain, setDomain] = useState<FLNDomain | null>(null);
  const [selectedOutcomeId, setSelectedOutcomeId] = useState<string | null>(null);
  const languageId: LanguageId = 'sat';
  const outcomes = grade && domain ? getLearningOutcomesByGradeAndDomain(grade, domain) : [];

  const handleGenerate = () => {
    if (grade && domain && selectedOutcomeId) {
      navigate('/lessons/generate', {
        state: {
          grade,
          domain,
          learningOutcomeId: selectedOutcomeId,
          languageId,
          authorId: user?.id,
        },
      });
    }
  };

  const isFormComplete = grade && domain && selectedOutcomeId;

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in zoom-in-95 duration-300">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Create Lesson</h1>
        <p className="text-gray-500 mt-2">Design a new localized learning module based on NIPUN/FLN outcomes.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left Column: Grade & Domain */}
        <div className="space-y-8">
          {/* Step 1: Grade */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">1. Select Grade</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4">
                {[1, 2, 3].map((g) => (
                  <Button
                    key={g}
                    aria-pressed={grade === g}
                    variant={grade === g ? 'primary' : 'outline'}
                    onClick={() => { setGrade(g as Grade); setSelectedOutcomeId(null); }}
                    className="flex-1 py-8 text-xl"
                  >
                    Grade {g}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Step 2: Domain */}
          <Card className={!grade ? 'opacity-50 pointer-events-none' : ''}>
            <CardHeader>
              <CardTitle className="text-lg">2. Select Domain</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <Button
                  variant={domain === 'literacy' ? 'primary' : 'outline'}
                  disabled={!grade}
                  aria-pressed={domain === 'literacy'}
                  onClick={() => { setDomain('literacy'); setSelectedOutcomeId(null); }}
                  className="py-8 flex flex-col items-center gap-2"
                >
                  <BookOpen size={24} />
                  <span>Literacy</span>
                </Button>
                <Button
                  variant={domain === 'numeracy' ? 'primary' : 'outline'}
                  disabled={!grade}
                  aria-pressed={domain === 'numeracy'}
                  onClick={() => { setDomain('numeracy'); setSelectedOutcomeId(null); }}
                  className="py-8 flex flex-col items-center gap-2"
                >
                  <Hash size={24} />
                  <span>Numeracy</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Outcome & Language */}
        <div className="space-y-8">
          {/* Step 3: Learning Outcome */}
          <Card className={!domain ? 'opacity-50 pointer-events-none' : ''}>
            <CardHeader>
              <CardTitle className="text-lg">3. Learning Outcome</CardTitle>
              <CardDescription>Select a target competency</CardDescription>
            </CardHeader>
            <CardContent>
              {outcomes.length > 0 ? (
                <div className="space-y-3">
                  {outcomes.map((outcome) => (
                    <button
                      type="button"
                      key={outcome.id}
                      aria-pressed={selectedOutcomeId === outcome.id}
                      onClick={() => setSelectedOutcomeId(outcome.id)}
                      className={`w-full text-left p-4 border rounded-xl cursor-pointer transition-all ${
                        selectedOutcomeId === outcome.id
                          ? 'border-primary-500 bg-primary-50 ring-2 ring-primary-200'
                          : 'border-gray-200 hover:border-primary-300 hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div className="font-medium text-gray-900">{outcome.title}</div>
                        {selectedOutcomeId === outcome.id && (
                          <CheckCircle2 className="text-primary-600" size={20} />
                        )}
                      </div>
                      <p className="text-sm text-gray-500 mt-1 line-clamp-2">{outcome.description}</p>
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-500 text-center py-4">{grade && domain ? 'No outcomes available for this combination.' : 'Select grade and domain first'}</p>
              )}
            </CardContent>
          </Card>

          {/* Step 4: Language */}
          <Card className={!selectedOutcomeId ? 'opacity-50 pointer-events-none' : ''}>
            <CardHeader>
              <CardTitle className="text-lg">4. Target Language</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Santali (ᱥᱟᱱᱛᱟᱲᱤ)</p>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="flex justify-end pt-4 border-t">
        <Button
          size="lg"
          onClick={handleGenerate}
          disabled={!isFormComplete}
          className="w-full sm:w-auto px-8"
        >
          Generate AI Lesson
        </Button>
      </div>
    </div>
  );
}
