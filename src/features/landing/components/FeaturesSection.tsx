import React from 'react';
import {
  Languages,
  Sparkles,
  Layers,
  UserCheck,
  BookOpen,
  WifiOff,
} from 'lucide-react';

const capabilities = [
  {
    icon: Languages,
    title: 'Mother-Tongue Learning',
    description:
      'Literacy and numeracy lesson drafts in Santali, written in Ol Chiki.',
  },
  {
    icon: Sparkles,
    title: 'AI-Powered Pedagogy',
    description:
      'Generate a draft from a grade and a curriculum learning outcome.',
  },
  {
    icon: Layers,
    title: 'Lesson Text and Audio',
    description:
      'Read approved lessons and generate narration for classroom listening.',
  },
  {
    icon: UserCheck,
    title: 'Teacher Review',
    description:
      'Edit the lesson and approve the version you want to teach.',
  },
  {
    icon: BookOpen,
    title: 'Teacher-Led Quizzes',
    description:
      'Ask the lesson questions aloud and reveal the answer when the class is ready.',
  },
  {
    icon: WifiOff,
    title: 'Offline Downloads',
    description:
      'Open saved lesson text and audio when the connection drops while the app is open.',
  },
];

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="border-t border-[#14281D]/10 bg-[#F7F3E8] px-6 py-24 text-[#101713] sm:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#E87836] uppercase">
            Core Capabilities
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#14281D] sm:text-4xl">
            Built for real classrooms.
          </h2>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="flex flex-col justify-between rounded-2xl border border-[#14281D]/12 bg-white/75 p-7 transition-shadow duration-200 hover:shadow-md"
              >
                <div>
                  <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#14281D] text-[#F7F3E8]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#14281D]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#101713]/75">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
