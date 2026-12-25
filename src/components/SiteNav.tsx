'use client';

import Link from 'next/link';
import { useState } from 'react';
import { pushEvent } from '@/lib/analytics';
import { SITE } from '@/lib/site';
import { CopyEmailButton } from './CopyEmailButton';

const HOME_LINKS = [
  { href: '/#work', label: 'Work' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#toolkit', label: 'Toolkit' },
  { href: '/#about', label: 'About' },
];

export function SiteNav({ variant }: { variant: 'home' | 'project' }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-4 z-50 flex flex-col items-center px-4">
      <nav
        aria-label="Main"
        className="glass-pill no-scrollbar flex max-w-full items-center gap-2 overflow-x-auto rounded-full px-3 py-2 sm:gap-5 sm:px-4"
      >
        <Link
          href="/#home"
          onClick={() => {
            setOpen(false);
            pushEvent({ event: 'nav_click', label: 'Home', destination: '/#home', menu: 'desktop' });
          }}
          className="flex shrink-0 items-center gap-2 pl-1 pr-2"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.85)]" />
          <span className="whitespace-nowrap text-xs font-semibold tracking-tight text-white sm:text-sm">
            {SITE.fullName}
          </span>
        </Link>

        {variant === 'home' ? (
          <>
            <div className="hidden items-center gap-4 text-xs text-zinc-400 md:flex">
              {HOME_LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() =>
                    pushEvent({ event: 'nav_click', label: l.label, destination: l.href, menu: 'desktop' })
                  }
                  className="transition-colors hover:text-white"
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
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-zinc-200 md:hidden"
            >
              {open ? (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              ) : (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </>
        ) : (
          <Link
            href="/#work"
            onClick={() =>
              pushEvent({ event: 'nav_click', label: 'All projects', destination: '/#work', menu: 'project_back' })
            }
            className="whitespace-nowrap px-2 text-xs text-zinc-400 transition-colors hover:text-amberAccent"
          >
            &larr; Back to Portfolio
          </Link>
        )}

        <CopyEmailButton
          location="header"
          className="ml-auto inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.08] px-3 py-1.5 text-[11px] font-medium text-white transition-all hover:bg-amberAccent hover:text-obsidian md:ml-1"
        />
      </nav>

      {variant === 'home' && open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="glass-surface mt-2 flex w-full max-w-xs flex-col gap-1 rounded-2xl border border-white/10 p-2 md:hidden"
        >
          {HOME_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => {
                setOpen(false);
                pushEvent({ event: 'nav_click', label: l.label, destination: l.href, menu: 'mobile' });
              }}
              className="rounded-xl px-4 py-2.5 text-xs font-medium text-zinc-300 transition-colors hover:bg-white/[0.06] hover:text-amberAccent"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
