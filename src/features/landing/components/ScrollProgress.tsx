import React from 'react';
import type { StoryChapter } from '../types/landing.types';

interface ScrollProgressProps {
  chapters: StoryChapter[];
  activeIndex: number;
  progress: number;
}

export function ScrollProgress({ chapters, activeIndex, progress }: ScrollProgressProps) {
  const active = chapters[activeIndex] ?? chapters[0];

  return (
    <aside
      aria-label="Story progress"
      className="pointer-events-none fixed right-6 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 lg:flex"
    >
      <span className="text-[11px] font-semibold tracking-[0.16em] text-[#F7F3E8]/85">
        {active.label}
      </span>
      <div className="relative h-36 w-[2px] overflow-hidden rounded-full bg-[#F7F3E8]/20">
        <div
          className="w-full rounded-full bg-[#E87836] transition-transform duration-150 ease-out"
          style={{
            height: '100%',
            transform: `scaleY(${Math.max(0.06, progress)})`,
            transformOrigin: 'top',
          }}
        />
      </div>
      <span className="text-[10px] tracking-widest text-[#F7F3E8]/60">
        {Math.round(progress * 100)}%
      </span>
    </aside>
  );
}
