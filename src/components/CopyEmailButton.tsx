'use client';

import { useState } from 'react';
import { pushEvent } from '@/lib/analytics';
import { SITE } from '@/lib/site';

interface CopyEmailButtonProps {
  location: 'header' | 'footer';
  className?: string;
}

export function CopyEmailButton({ location, className }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    pushEvent({ event: 'copy_email_click', location });
    try {
      await navigator.clipboard.writeText(SITE.email);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = SITE.email;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  }

  return (
    <>
      <button type="button" onClick={handleCopy} className={className}>
        <span>{copied ? 'Copied!' : 'Copy Email'}</span>
      </button>
      {copied && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-[100] flex -translate-x-1/2 items-center gap-2 rounded-full glass-pill px-4 py-2.5 text-xs font-medium text-white shadow-soft"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-amberAccent" />
          <span>Copied — {SITE.email}</span>
        </div>
      )}
    </>
  );
}
