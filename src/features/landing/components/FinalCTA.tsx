import React from 'react';
import { TryPalashButton } from './TryPalashButton';

export function FinalCTA() {
  return (
    <section className="bg-[#14281D] px-6 py-24 text-[#F7F3E8] sm:px-10 lg:py-32">
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-xs font-semibold tracking-[0.2em] text-[#F2A16D] uppercase">
          PALASH AI
        </p>
        <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
          Every child deserves to be understood.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#F7F3E8]/80 sm:text-lg">
          Join us in building a more inclusive, intelligent and accessible future
          of education.
        </p>
        <div className="mt-8 flex justify-center">
          <TryPalashButton size="lg" />
        </div>
      </div>
    </section>
  );
}
