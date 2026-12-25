'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { pushEvent } from '@/lib/analytics';

const MILESTONES: Array<25 | 50 | 75 | 90 | 100> = [25, 50, 75, 90, 100];

/** Tracks scroll depth milestones (25/50/75/90/100%) and section visibility per route. */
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
    let observer: IntersectionObserver | null = null;
    if (targets.length > 0 && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const id = entry.target.id;
            if (id && !firedSections.has(id)) {
              firedSections.add(id);
              pushEvent({ event: 'section_view', section_id: id, page_path: pathname });
            }
          }
        },
        { threshold: 0.25 }
      );
      targets.forEach((el) => observer?.observe(el));
    }

    return () => {
      window.removeEventListener('scroll', checkScroll);
      observer?.disconnect();
    };
  }, [pathname]);

  return null;
}
