'use client';

import { useEffect, useState } from 'react';
import { pushEvent } from '@/lib/analytics';
import { IMPACT_METRICS, PRESS_LINKS } from '@/lib/site';

export function ImpactStrip() {
  const [values, setValues] = useState<string[]>(IMPACT_METRICS.map((m) => m.display));

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const duration = 2200;
    let rafId = 0;

    const timer = setTimeout(() => {
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        setValues(IMPACT_METRICS.map((m) => `${Math.round(eased * m.target).toLocaleString()}${m.suffix}`));
        if (p < 1) rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    }, 350);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="glass-surface mt-10 overflow-hidden rounded-2xl border border-white/10 sm:mt-12">
      {/* Top Row: Quick Jumps + Count-up Metrics */}
      <div className="flex flex-col justify-between gap-5 px-5 py-4 sm:px-6 lg:flex-row lg:items-center">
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
              <div className="text-xl font-semibold tabular-nums tracking-tight text-white sm:text-2xl">{values[idx]}</div>
              <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">{m.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Divider + Bottom Row: The Platform in the Press */}
      <div id="press" className="border-t border-white/10 px-5 py-3 sm:px-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-0">
          <div className="shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-amberAccent lg:border-r lg:border-white/10 lg:pr-5">
            The Platform in the Press
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-4 lg:flex lg:flex-1 lg:items-center lg:gap-0 lg:divide-x lg:divide-white/10">
            {PRESS_LINKS.map((item, idx) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => pushEvent({ event: 'press_link_click', label: item.label, destination: item.href })}
                className={`group flex min-w-0 items-center justify-between gap-2 text-xs text-zinc-300 transition-colors hover:text-amberAccent lg:flex-1 ${
                  idx === PRESS_LINKS.length - 1 ? 'lg:pl-5' : 'lg:px-5'
                }`}
              >
                <span className="truncate">
                  <span className="mr-1.5 font-mono text-[10px] text-zinc-500">{item.tag}</span>
                  {item.label}
                </span>
                <span className="shrink-0 font-mono text-[11px] text-zinc-500 group-hover:text-amberAccent">
                  {item.action} ↗
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
