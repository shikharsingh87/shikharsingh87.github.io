'use client';

import { useEffect } from 'react';
import { pushEvent } from '@/lib/analytics';

interface Props {
  target: 'linkedin' | 'github';
  destination: string;
  label: string;
}

export function GoRedirectClient({ target, destination, label }: Props) {
  useEffect(() => {
    pushEvent({
      event: 'outbound_redirect',
      target,
      destination,
    });
    const timer = window.setTimeout(() => {
      window.location.replace(destination);
    }, 300);
    return () => window.clearTimeout(timer);
  }, [target, destination]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#08080A] px-6 text-center text-white">
      <div className="rounded-2xl border border-white/10 bg-white/5 px-6 py-5 backdrop-blur">
        <p className="font-mono text-xs uppercase tracking-widest text-amberAccent">Redirecting</p>
        <h1 className="mt-2 text-lg font-semibold">Opening {label}…</h1>
        <p className="mt-2 text-xs text-zinc-400">
          If you are not redirected automatically,{' '}
          <a href={destination} className="text-amberAccent underline">
            click here
          </a>
          .
        </p>
      </div>
    </main>
  );
}
