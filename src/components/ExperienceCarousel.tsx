'use client';

import { useEffect, useRef, useState } from 'react';
import { pushEvent } from '@/lib/analytics';
import { EXPERIENCE } from '@/lib/site';

export function ExperienceCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  const updateScrollState = () => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < maxScroll - 8);
    const firstCard = el.querySelector<HTMLElement>('[data-exp-card]');
    if (firstCard) {
      const step = firstCard.offsetWidth + 20;
      setActiveIndex(Math.min(EXPERIENCE.length - 1, Math.round(el.scrollLeft / step)));
    }
  };

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState, { passive: true });
    return () => window.removeEventListener('resize', updateScrollState);
  }, []);

  const scrollByCard = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.querySelector<HTMLElement>('[data-exp-card]');
    const step = firstCard ? firstCard.offsetWidth + 20 : 360;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
    pushEvent({
      event: 'cta_click',
      target: dir < 0 ? 'experience_prev' : 'experience_next',
      location: 'experience_carousel',
    });
  };

  return (
    <div>
      {/* Header + Top-Right Manual Controls (stacked vertically on the right in the same row) */}
      <div className="mb-8 flex items-end justify-between gap-4">
        <div className="min-w-0">
          <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-amberAccent/90">
            02 · What I Have Delivered
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Organizations &amp; Impact
          </h2>
        </div>

        <div className="flex shrink-0 flex-col items-end gap-1.5">
          <span className="font-mono text-[11px] text-zinc-400">
            {String(activeIndex + 1).padStart(2, '0')} / {String(EXPERIENCE.length).padStart(2, '0')}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              disabled={!canPrev}
              aria-label="Previous organization"
              className="glass-surface inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-sm text-white transition-all hover:border-amberAccent/60 hover:text-amberAccent disabled:cursor-not-allowed disabled:opacity-35 sm:h-10 sm:w-10"
            >
              &larr;
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              disabled={!canNext}
              aria-label="Next organization"
              className="glass-surface inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-sm text-white transition-all hover:border-amberAccent/60 hover:text-amberAccent disabled:cursor-not-allowed disabled:opacity-35 sm:h-10 sm:w-10"
            >
              &rarr;
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Scroll-Snap Carousel (3 visible on desktop, 2 on tablet, 1 on mobile) */}
      <div
        ref={trackRef}
        onScroll={updateScrollState}
        className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2"
      >
        {EXPERIENCE.map((exp, idx) => (
          <div
            key={`${exp.company}-${idx}`}
            data-exp-card
            className="glass-surface flex w-[86%] shrink-0 snap-start flex-col rounded-2xl border border-white/10 p-6 sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-13.4px)]"
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-amberAccent">
                {exp.period}
              </span>
              <span className="stack-pill rounded-full px-2 py-0.5 font-mono text-[10px]">{exp.city}</span>
            </div>
            <h3 className="text-base font-semibold text-white sm:text-lg">{exp.company}</h3>
            <p className="mt-0.5 text-xs text-zinc-400">{exp.role}</p>
            <ul className="mt-4 list-none space-y-2.5 p-0 text-xs leading-relaxed text-zinc-300">
              {exp.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2">
                  <span className="mt-0.5 text-amberAccent">▸</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
