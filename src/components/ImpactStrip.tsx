'use client';

import { useEffect, useState } from 'react';
import { pushEvent } from '@/lib/analytics';
import { IMPACT_METRICS } from '@/lib/site';

export function ImpactStrip() {
  const [values, setValues] = useState<string[]>(IMPACT_METRICS.map((m) => m.display));

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const duration = 900;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValues(IMPACT_METRICS.map((m) => `${Math.round(eased * m.target).toLocaleString()}${m.suffix}`));
      if (p < 1) rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className="glass-surface mt-8 flex flex-col justify-between gap-5 rounded-2xl border border-white/10 px-5 py-4 sm:px-6 lg:flex-row lg:items-center">
      <div className="flex shrink-0 flex-col items-start gap-2 font-mono text-xs lg:border-r lg:border-white/10 lg:pr-8">
        <a
          href="#work"
          onClick={() => pushEvent({ event: 'cta_click', target: 'jump_to_case_studies', location: 'impact_strip' })}
          className="inline-flex items-center gap-1.5 text-zinc-300 transition-colors hover:text-amberAccent"
        >
          <span>Jump to case studies</span>
          <span className="text-amberAccent">→</span>
        </a>
        <a
          href="#experience"
          onClick={() => pushEvent({ event: 'cta_click', target: 'scroll_to_impact', location: 'impact_strip' })}
          className="inline-flex items-center gap-1.5 text-zinc-300 transition-colors hover:text-amberAccent"
        >
          <span>Scroll to see impact</span>
          <span className="text-amberAccent">↓</span>
        </a>
      </div>

      <div className="grid flex-1 grid-cols-2 gap-5 sm:grid-cols-4 sm:gap-8 lg:gap-10 lg:pl-2">
        {IMPACT_METRICS.map((m, idx) => (
          <div key={m.label}>
            <div className="text-xl font-semibold tracking-tight text-white sm:text-2xl">{values[idx]}</div>
            <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">{m.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
