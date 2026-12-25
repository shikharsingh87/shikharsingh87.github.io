'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/** Activates `.reveal` -> `.reveal.is-in` entrances on scroll and when filter results mount. */
export function RevealObserver() {
  const pathname = usePathname() || '/';

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealAll = (els: Element[]) => els.forEach((el) => el.classList.add('is-in'));

    if (reduce || !('IntersectionObserver' in window)) {
      revealAll(Array.from(document.querySelectorAll('.reveal')));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -4% 0px' }
    );

    const observeUnseen = () => {
      document.querySelectorAll<HTMLElement>('.reveal:not(.is-in)').forEach((el) => observer.observe(el));
    };

    observeUnseen();

    const mut = new MutationObserver(() => observeUnseen());
    mut.observe(document.body, { childList: true, subtree: true });

    return () => {
      mut.disconnect();
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
