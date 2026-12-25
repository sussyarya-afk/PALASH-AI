import React from 'react';
import { TryPalashButton } from './TryPalashButton';

export function LandingFooter() {
  return (
    <footer className="border-t border-[#F7F3E8]/10 bg-[#0C1A12] px-6 py-12 text-[#F7F3E8] sm:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center">
            <img
              src="/images/palash-logo.png"
              alt="PALASH AI"
              className="h-10 w-auto object-contain drop-shadow-[0_2px_8px_rgba(247,243,232,0.4)]"
            />
          </div>
          <p className="mt-2 max-w-md text-xs leading-relaxed text-[#9CAF98]">
            AI-powered mother-tongue learning and foundational literacy &amp; numeracy
            for rural and tribal communities.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#F7F3E8]/80">
          <a href="#mission" className="hover:text-[#F7F3E8]">About</a>
          <a href="#how-it-works" className="hover:text-[#F7F3E8]">How It Works</a>
          <a href="#features" className="hover:text-[#F7F3E8]">Features</a>
          <TryPalashButton size="sm" />
        </div>
      </div>
    </footer>
  );
}
