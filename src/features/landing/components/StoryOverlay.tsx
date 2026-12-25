import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import type { StoryChapter } from '../types/landing.types';
import { TryPalashButton } from './TryPalashButton';

interface StoryOverlayProps {
  chapter: StoryChapter;
}

export function StoryOverlay({ chapter }: StoryOverlayProps) {
  const alignClasses =
    chapter.align === 'center'
      ? 'items-center justify-center text-center'
      : chapter.align === 'bottom-left'
        ? 'items-end justify-start pb-14 sm:pb-20 text-left'
        : 'items-end sm:items-center justify-start pb-14 sm:pb-0 text-left';

  return (
    <div className={`pointer-events-none relative z-20 mx-auto flex h-full w-full max-w-7xl px-6 sm:px-10 ${alignClasses}`}>
      <AnimatePresence mode="wait">
        <motion.div
          key={chapter.id}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className={`pointer-events-auto max-w-2xl ${chapter.align === 'center' ? 'mx-auto' : ''}`}
        >
          {chapter.eyebrow ? (
            <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#F2A16D] uppercase">
              {chapter.eyebrow}
            </p>
          ) : (
            <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#F7F3E8]/75 uppercase">
              {chapter.label}
            </p>
          )}

          <h1 className="whitespace-pre-line text-4xl font-bold leading-[1.06] tracking-tight text-[#F7F3E8] sm:text-5xl lg:text-6xl">
            {chapter.title}
            {chapter.highlight && (
              <>
                {'\n'}
                <span className="text-[#E87836]">{chapter.highlight}</span>
              </>
            )}
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#F7F3E8]/88 sm:text-lg">
            {chapter.description}
          </p>

          {(chapter.isOpening || chapter.isClosing) && (
            <div className={`mt-7 flex flex-wrap items-center gap-4 ${chapter.align === 'center' ? 'justify-center' : ''}`}>
              <TryPalashButton size="lg" />
              <a
                href={chapter.isOpening ? '#mission' : '#how-it-works'}
                className="inline-flex items-center gap-2 rounded-full border border-[#F7F3E8]/35 bg-[#14281D]/45 px-5 py-3 text-sm font-medium text-[#F7F3E8] backdrop-blur-sm transition-colors hover:border-[#F7F3E8]/70 hover:bg-[#14281D]/70"
              >
                <span>{chapter.isOpening ? 'Discover Our Vision' : 'Explore How It Works'}</span>
                {chapter.isOpening && <ArrowDown className="h-4 w-4" />}
              </a>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {chapter.isOpening && (
        <div className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-[#F7F3E8]/70 sm:flex">
          <span className="text-[10px] font-medium tracking-[0.22em] uppercase">Scroll to explore</span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
        </div>
      )}
    </div>
  );
}
