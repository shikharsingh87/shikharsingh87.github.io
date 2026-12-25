'use client';

import { useState } from 'react';
import { pushEvent } from '@/lib/analytics';
import { RECRUITER_FAQS } from '@/lib/site';

export function RecruiterFaq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="flex flex-col gap-3">
      {RECRUITER_FAQS.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={item.q}
            className="glass-surface overflow-hidden rounded-2xl border border-white/10 transition-colors hover:border-amberAccent/35"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => {
                const next = isOpen ? null : idx;
                setOpenIdx(next);
                pushEvent({
                  event: 'cta_click',
                  target: 'faq_toggle',
                  location: 'recruiter_faq',
                  destination: `#faq-${idx + 1}`,
                });
              }}
              className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left"
            >
              <span className="text-sm font-semibold text-white sm:text-base">{item.q}</span>
              <span
                className={`shrink-0 font-mono text-sm text-amberAccent transition-transform duration-300 ${
                  isOpen ? 'rotate-45' : ''
                }`}
                aria-hidden="true"
              >
                +
              </span>
            </button>
            <div
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p className="m-0 border-t border-white/10 px-6 pb-5 pt-4 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
