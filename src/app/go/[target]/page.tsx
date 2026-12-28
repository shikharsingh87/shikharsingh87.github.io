import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SITE } from '@/lib/site';
import { GoRedirectClient } from './GoRedirectClient';

export const dynamicParams = false;

const TARGETS = {
  linkedin: { destination: SITE.linkedin, label: 'LinkedIn Profile' },
  github: { destination: SITE.github, label: 'GitHub Profile' },
} as const;

export function generateStaticParams() {
  return [{ target: 'linkedin' }, { target: 'github' }];
}

export const metadata: Metadata = {
  title: 'Redirecting…',
  robots: { index: false, follow: false },
};

export default function GoRedirectPage({ params }: { params: { target: string } }) {
  const entry = TARGETS[params.target as keyof typeof TARGETS];
  if (!entry) notFound();
  return (
    <GoRedirectClient
      target={params.target as 'linkedin' | 'github'}
      destination={entry.destination}
      label={entry.label}
    />
  );
}
