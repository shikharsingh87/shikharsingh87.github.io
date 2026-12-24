'use client';

import Link from 'next/link';
import { useState } from 'react';
import { pushEvent } from '@/lib/analytics';
import { SITE } from '@/lib/site';
import { ThemeToggle } from './ThemeToggle';

const HOME_LINKS = [
  { href: '/#how', label: 'How I build' },
  { href: '/#work', label: 'Work' },
  { href: '/#contact', label: 'Contact' },
];

/** Floating glass pill. variant "home" shows section anchors (+ mobile drawer), "project" shows a back link. */
export function SiteNav({ variant }: { variant: 'home' | 'project' }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="sticky top-[14px] z-30 px-4">
      <header className="glass-edge mx-auto max-w-[1120px] rounded-[28px] border border-line bg-nav backdrop-blur-[22px] backdrop-saturate-150">
        <div className="flex items-center justify-between gap-4 py-2 pl-6 pr-2.5">
          <Link href="/" className="flex items-center gap-2 text-[17px] font-bold tracking-[-0.02em]" onClick={() => setOpen(false)}>
            <span>
              {SITE.name}
              <span className="text-accent">.</span>
            </span>
          </Link>

          <nav className="flex items-center gap-1.5" aria-label="Main">
            {variant === 'home' ? (
              <>
                <div className="hidden items-center gap-1 md:flex">
                  {HOME_LINKS.map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      onClick={() => pushEvent({ event: 'nav_click', label: l.label, destination: l.href, menu: 'desktop' })}
                      className="rounded-full px-4 py-2.5 text-[14.5px] font-medium text-muted transition-colors hover:bg-chip hover:text-ink"
                    >
                      {l.label}
                    </Link>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setOpen((v) => !v)}
                  aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
                  aria-expanded={open}
                  aria-controls="mobile-nav"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-chip text-ink md:hidden"
                >
                  {open ? (
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  ) : (
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                      <path d="M4 7h16M4 12h16M4 17h16" />
                    </svg>
                  )}
                </button>
              </>
            ) : (
              <Link
                href="/#work"
                onClick={() => pushEvent({ event: 'nav_click', label: 'All projects', destination: '/#work', menu: 'project_back' })}
                className="rounded-full px-4 py-2.5 text-[14.5px] font-medium text-muted transition-colors hover:bg-chip hover:text-ink"
              >
                &larr; All projects
              </Link>
            )}
            <ThemeToggle />
          </nav>
        </div>

        {variant === 'home' && open && (
          <nav
            id="mobile-nav"
            aria-label="Mobile"
            className="flex flex-col gap-1 border-t border-line px-4 pb-4 pt-3 md:hidden"
          >
            {HOME_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => {
                  setOpen(false);
                  pushEvent({ event: 'nav_click', label: l.label, destination: l.href, menu: 'mobile' });
                }}
                className="rounded-2xl px-4 py-3 text-[15.5px] font-medium text-muted transition-colors hover:bg-chip hover:text-ink"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        )}
      </header>
    </div>
  );
}
