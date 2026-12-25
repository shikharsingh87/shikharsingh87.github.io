'use client';

import { useEffect, useMemo, useRef, useState } from 'react';

const HIGHLIGHT_WORDS = new Set([
  'ai',
  'transformation,',
  'martech,',
  '14+',
  'years',
  'jio',
  'financial',
  'services,',
  'hdfc',
  'bank,',
  'icici',
  'ogilvy.',
  'campaign',
  'p&l',
  '9',
  'production',
  '35+',
  'ceo',
  'cto',
]);

/** Scroll-scrubbed word-by-word highlight reveal for the About statement. */
export function AboutScrubText({ text }: { text: string }) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const words = useMemo(() => text.split(/\s+/).filter(Boolean), [text]);
  const [litCount, setLitCount] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setLitCount(words.length);
      return;
    }

    let rafId = 0;
    const update = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.84;
      const end = vh * 0.3;
      const progress = Math.max(0, Math.min(1, (start - rect.top) / (start - end)));
      setLitCount(Math.round(progress * words.length));
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, [words.length]);

  return (
    <p ref={containerRef} className="about-scrub text-sm leading-relaxed sm:text-base">
      {words.map((word, idx) => {
        const clean = word.toLowerCase();
        const isAccent = HIGHLIGHT_WORDS.has(clean);
        const isOn = idx < litCount;
        return (
          <span
            key={`${word}-${idx}`}
            className={`${isOn ? 'is-on' : ''} ${isAccent ? 'is-accent' : ''}`}
          >
            {word}{' '}
          </span>
        );
      })}
    </p>
  );
}
