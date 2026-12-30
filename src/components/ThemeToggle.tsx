'use client';

import { pushEvent } from '@/lib/analytics';

export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    root.classList.toggle('dark', next === 'dark');
    try { localStorage.setItem('theme', next); } catch {}
    pushEvent({ event: 'theme_toggle', theme: next });
  }
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle bright and dark theme"
      title="Toggle Bright / Dark theme"
      className="glass-pill inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-ink transition hover:opacity-90"
    >
      <svg className="i-sun" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 17a5 5 0 100-10 5 5 0 000 10zM12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" />
      </svg>
      <svg className="i-moon" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z" />
      </svg>
    </button>
  );
}
