'use client';

import { useEffect, useState } from 'react';
import { getSiteContext } from '@/lib/analytics';

interface LoggedEvent {
  id: number;
  event: string;
  detail: string;
  platform: string;
  time: string;
}

function summarize(payload: Record<string, unknown>): string {
  if (payload.event === 'scroll_depth') return `${payload.percent}%`;
  if (payload.event === 'section_view') return `#${payload.section_id}`;
  if (payload.event === 'project_card_click') return String(payload.slug || '');
  if (payload.event === 'filter_select') return String(payload.tag || '');
  if (payload.event === 'project_search') return `len=${payload.query_length} (${payload.result_count})`;
  if (payload.event === 'cta_click') return String(payload.target || '');
  if (payload.event === 'nav_click') return String(payload.label || '');
  if (payload.event === 'press_link_click') return String(payload.label || '');
  if (payload.event === 'dossier_interact') return String(payload.action || '');
  return String(payload.location || '');
}

/** Compact live GTM / GA4 telemetry pill in the navbar showing real-time clicks & scroll events. */
export function TelemetryPill() {
  const [open, setOpen] = useState(false);
  const [events, setEvents] = useState<LoggedEvent[]>([]);
  const [platform, setPlatform] = useState('local');

  useEffect(() => {
    setPlatform(getSiteContext().site_platform);
    let seq = 0;

    const onEvent = (e: Event) => {
      const data = (e as CustomEvent<Record<string, unknown>>).detail;
      if (!data || typeof data.event !== 'string') return;
      const now = new Date();
      const time = now.toTimeString().slice(0, 8);
      seq += 1;
      setEvents((prev) => [
        {
          id: seq,
          event: data.event as string,
          detail: summarize(data),
          platform: String(data.site_platform || 'local'),
          time,
        },
        ...prev.slice(0, 9),
      ]);
    };

    window.addEventListener('portfolio:datalayer', onEvent);
    return () => window.removeEventListener('portfolio:datalayer', onEvent);
  }, []);

  const latest = events[0];

  return (
    <div className="relative mt-2 self-end shrink-0 sm:fixed sm:right-5 sm:top-4 sm:mt-0 sm:z-50">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Toggle live GA4 and GTM event stream"
        className="glass-pill inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-amberAccent/35 px-3.5 py-2 font-mono text-[11px] text-amberAccent transition-all hover:border-amberAccent/70 hover:bg-amberAccent/15"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-amberAccent" />
        <span>
          {latest ? `${latest.event}${latest.detail ? ` · ${latest.detail}` : ''}` : 'GA4 · GTM Live'}
        </span>
        {events.length > 0 && (
          <span className="rounded-full bg-amberAccent px-1.5 py-0.5 text-[9px] font-bold leading-none text-obsidian">
            {events.length}
          </span>
        )}
      </button>

      {open && (
        <div className="glass-surface fixed right-4 top-16 z-50 w-[320px] max-w-[92vw] rounded-2xl border border-white/15 p-4 shadow-soft sm:absolute sm:right-0 sm:top-11">
          <div className="mb-2.5 flex items-center justify-between border-b border-white/10 pb-2">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-amberAccent">
                Live Event Telemetry
              </div>
              <div className="font-mono text-[10px] text-zinc-400">
                site_platform: <span className="text-white">{platform}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-full px-2 py-0.5 font-mono text-[10px] text-zinc-400 hover:text-white"
            >
              Close
            </button>
          </div>

          {events.length === 0 ? (
            <p className="m-0 py-3 font-mono text-[11px] text-zinc-400">
              Scroll or click anywhere to see live GTM dataLayer events.
            </p>
          ) : (
            <ul className="m-0 flex max-h-[240px] list-none flex-col gap-1.5 overflow-y-auto p-0">
              {events.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-2 rounded-lg bg-white/[0.04] px-2.5 py-1.5 font-mono text-[10.5px]"
                >
                  <span className="truncate text-white">
                    <span className="text-amberAccent">{item.event}</span>
                    {item.detail ? <span className="text-zinc-400"> · {item.detail}</span> : null}
                  </span>
                  <span className="shrink-0 text-[9.5px] text-zinc-500">{item.time}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
