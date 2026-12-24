'use client';

import Link from 'next/link';
import type { ComponentProps } from 'react';
import { type AnalyticsEvent, pushEvent } from '@/lib/analytics';

type AnchorProps = ComponentProps<'a'> & {
  event: AnalyticsEvent;
};

/** Client wrapper for anchor links in Server Components to emit GTM dataLayer events. */
export function TrackedAnchor({ event, onClick, ...rest }: AnchorProps) {
  return (
    <a
      {...rest}
      onClick={(e) => {
        pushEvent(event);
        onClick?.(e);
      }}
    />
  );
}

type NextLinkProps = ComponentProps<typeof Link> & {
  event: AnalyticsEvent;
};

export function TrackedLink({ event, onClick, ...rest }: NextLinkProps) {
  return (
    <Link
      {...rest}
      onClick={(e) => {
        pushEvent(event);
        onClick?.(e);
      }}
    />
  );
}
