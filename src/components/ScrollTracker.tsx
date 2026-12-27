'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { pushEvent } from '@/lib/analytics';

const MILESTONES: Array<25 | 50 | 75 | 90 | 100> = [25, 50, 75, 90, 100];

/** Tracks scroll depth milestones (25/50/75/90/100%), section views, and active section time. */
export function ScrollTracker() {
  const pathname = usePathname() || '/';

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    const navEntry = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
    if (navEntry?.type === 'reload') {
      if (window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, []);

  useEffect(() => {
    const firedDepth = new Set<number>();
    const firedSections = new Set<string>();
    const activeStartMs = new Map<string, number>();

    const flushSection = (id: string, now: number) => {
      const started = activeStartMs.get(id);
      if (started === undefined) return;
      activeStartMs.delete(id);
      const durationSec = Math.round((now - started) / 1000);
      if (durationSec >= 1) {
        pushEvent({
          event: 'section_engage',
          section_id: id,
          page_path: pathname,
          duration_sec: durationSec,
        });
      }
    };

    const flushAllSections = () => {
      const now = performance.now();
      for (const id of Array.from(activeStartMs.keys())) {
        flushSection(id, now);
      }
    };

    const checkScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const pct = Math.min(100, Math.round((window.scrollY / scrollable) * 100));
      for (const m of MILESTONES) {
        if (pct >= m && !firedDepth.has(m)) {
          firedDepth.add(m);
          pushEvent({ event: 'scroll_depth', percent: m, page_path: pathname });
        }
      }
    };

    window.addEventListener('scroll', checkScroll, { passive: true });
    checkScroll();

    const targets = Array.from(document.querySelectorAll<HTMLElement>('section[id], footer[id], #press'));
    const visibleIds = new Set<string>();

    const handleVisibilityChange = () => {
      const now = performance.now();
      if (document.visibilityState === 'hidden') {
        flushAllSections();
      } else {
        for (const id of visibleIds) {
          if (!activeStartMs.has(id)) {
            activeStartMs.set(id, now);
          }
        }
      }
    };

    let observer: IntersectionObserver | null = null;
    if (targets.length > 0 && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          const now = performance.now();
          for (const entry of entries) {
            const id = entry.target.id;
            if (!id) continue;
            if (entry.isIntersecting) {
              visibleIds.add(id);
              if (!firedSections.has(id)) {
                firedSections.add(id);
                pushEvent({ event: 'section_view', section_id: id, page_path: pathname });
              }
              if (document.visibilityState === 'visible' && !activeStartMs.has(id)) {
                activeStartMs.set(id, now);
              }
            } else {
              visibleIds.delete(id);
              flushSection(id, now);
            }
          }
        },
        { threshold: 0.25 }
      );
      targets.forEach((el) => observer?.observe(el));
    }

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pagehide', flushAllSections);

    return () => {
      window.removeEventListener('scroll', checkScroll);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pagehide', flushAllSections);
      observer?.disconnect();
      flushAllSections();
    };
  }, [pathname]);

  return null;
}
