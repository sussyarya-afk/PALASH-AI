import React from 'react';

export function SolutionSection() {
  return (
    <section className="border-t border-[#14281D]/10 bg-[#F7F3E8] px-6 py-24 text-[#101713] sm:px-10 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#E87836] uppercase">
            The PALASH AI Solution
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#14281D] sm:text-4xl">
            More than translation. Meaningful learning.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#101713]/80 sm:text-lg">
            Ordinary word-for-word translation misses local idioms, cultural
            references, and foundational pedagogy. PALASH AI transforms learning
            outcomes into structured, mother-tongue-based lessons—adapting
            explanations, examples, and assessments to how children actually
            think and learn.
          </p>
        </div>
      </div>
    </section>
  );
}
