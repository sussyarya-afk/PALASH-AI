import React, { useEffect, useRef, useState } from 'react';
import { STORY_CHAPTERS } from '../data/storyChapters';
import { useScrollProgress } from '../hooks/useScrollProgress';
import { useVideoScrubbing } from '../hooks/useVideoScrubbing';
import { StoryOverlay } from './StoryOverlay';
import { ScrollProgress } from './ScrollProgress';

export function CinematicHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (mq) {
      setReducedMotion(mq.matches);
      const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    }
  }, []);

  const progress = useScrollProgress(containerRef);
  const { hasError } = useVideoScrubbing(videoRef, progress, reducedMotion);

  const activeIndex = Math.max(
    0,
    STORY_CHAPTERS.findIndex((ch, idx) =>
      idx === STORY_CHAPTERS.length - 1
        ? progress >= ch.start
        : progress >= ch.start && progress < ch.end
    )
  );
  const activeChapter = STORY_CHAPTERS[activeIndex] ?? STORY_CHAPTERS[0];

  return (
    <section
      id="top"
      ref={containerRef}
      aria-label="Building the Future of Education"
      className="relative h-[260vh] w-full bg-[#0C1A12] md:h-[360vh]"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {!hasError ? (
          <video
            ref={videoRef}
            src="/videos/palash-school.mp4"
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[#14281D] via-[#0C1A12] to-[#1D3B2A]"
          />
        )}

        {/* Subtle directional gradient for text readability without darkening the warm scene */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0C1A12]/75 via-[#0C1A12]/25 to-[#0C1A12]/35"
        />

        <StoryOverlay chapter={activeChapter} />
        <ScrollProgress
          chapters={STORY_CHAPTERS}
          activeIndex={activeIndex}
          progress={progress}
        />
      </div>
    </section>
  );
}
