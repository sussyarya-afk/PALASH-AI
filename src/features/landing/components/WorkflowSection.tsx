import React from 'react';

const steps = [
  'Choose a grade and learning outcome',
  'Generate a Santali draft',
  'Review and approve the lesson',
  'Teach with text, audio and quiz questions',
];

export function WorkflowSection() {
  return (
    <section
      id="how-it-works"
      className="border-t border-[#14281D]/10 bg-[#F7F3E8] px-6 py-24 text-[#101713] sm:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#E87836] uppercase">
            How PALASH AI Works
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#14281D] sm:text-4xl">
            From learning outcomes to real understanding.
          </h2>
        </div>

        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li
              key={step}
              className="rounded-2xl border border-[#14281D]/12 bg-white/70 p-6"
            >
              <span className="text-xs font-bold tracking-widest text-[#E87836]">
                {String(index + 1).padStart(2, '0')}
              </span>
              <p className="mt-2 text-base font-semibold text-[#14281D]">{step}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
