'use client';

import Link from 'next/link';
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

  const renderPill = (item: (typeof PRESS_LINKS)[number], idx: number) => {
    const isExternal = item.href.startsWith('http');
    const classes =
      'stack-pill group inline-flex shrink-0 items-center gap-2 rounded-full px-3.5 py-1.5 text-xs text-zinc-200 transition-colors hover:border-amberAccent/50 hover:text-amberAccent';

    const content = (
      <>
        <span className="h-1.5 w-1.5 rounded-full bg-amberAccent" />
        <span className="font-mono text-[10px] text-zinc-400">{item.tag}</span>
        <span className="font-medium text-white group-hover:text-amberAccent">{item.label}</span>
        <span className="font-mono text-[10px] text-zinc-500 group-hover:text-amberAccent">
          {item.action} ↗
        </span>
      </>
    );

    if (isExternal) {
      return (
        <a
          key={`${item.label}-${idx}`}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => pushEvent({ event: 'press_link_click', label: item.label, destination: item.href })}
          className={classes}
        >
          {content}
        </a>
      );
    }

    return (
      <Link
        key={`${item.label}-${idx}`}
        href={item.href}
        onClick={() => pushEvent({ event: 'press_link_click', label: item.label, destination: item.href })}
        className={classes}
      >
        {content}
      </Link>
    );
  };

  return (
    <div className="glass-surface mt-10 overflow-hidden rounded-2xl border border-white/10 sm:mt-12">
      {/* Top Row: Quick Jumps + Count-up Metrics (aligned 200px left column) */}
      <div className="flex flex-col justify-between gap-5 px-5 py-4 sm:px-6 lg:flex-row lg:items-center lg:gap-0">
        <div className="flex shrink-0 flex-col items-start gap-2 font-mono text-xs lg:w-[200px] lg:border-r lg:border-white/10 lg:pr-5">
          <a
            href="#work"
            onClick={() => pushEvent({ event: 'cta_click', target: 'jump_to_case_studies', location: 'impact_strip' })}
            className="inline-flex items-center gap-1.5 whitespace-nowrap text-zinc-300 transition-colors hover:text-amberAccent"
          >
            <span>Jump to case studies</span>
            <span className="text-amberAccent">→</span>
          </a>
          <a
            href="#experience"
            onClick={() => pushEvent({ event: 'cta_click', target: 'scroll_to_impact', location: 'impact_strip' })}
            className="inline-flex items-center gap-1.5 whitespace-nowrap text-zinc-300 transition-colors hover:text-amberAccent"
          >
            <span>Scroll to see impact</span>
            <span className="text-amberAccent">↓</span>
          </a>
        </div>

        <div className="grid flex-1 grid-cols-2 gap-5 sm:grid-cols-4 sm:gap-8 lg:gap-10 lg:pl-6">
          {IMPACT_METRICS.map((m, idx) => (
            <div key={m.label}>
              <div className="text-xl font-semibold tabular-nums tracking-tight text-white sm:text-2xl">
                {values[idx]}
              </div>
              <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">{m.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Divider + Bottom Row: 7 Moving Pills Marquee (pauses on hover, aligned 200px left column) */}
      <div id="press" className="border-t border-white/10 px-5 py-3 sm:px-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-0">
          <div className="shrink-0 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.2em] text-amberAccent lg:w-[200px] lg:border-r lg:border-white/10 lg:pr-5">
            Platform in Press
          </div>
          <div className="marquee-wrapper marquee-mask min-w-0 flex-1 overflow-hidden lg:pl-6">
            <div className="marquee-track gap-3">
              {[...PRESS_LINKS, ...PRESS_LINKS].map((item, idx) => renderPill(item, idx))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
