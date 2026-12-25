import Link from 'next/link';
import { SiteNav } from '@/components/SiteNav';

export default function NotFound() {
  return (
    <>
      <SiteNav variant="project" />
      <main className="mx-auto max-w-5xl px-5 py-40 sm:px-8">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-amberAccent">404 · Not Found</p>
        <h1 className="m-0 mb-4 text-4xl font-semibold tracking-tight text-white sm:text-6xl">Page not found.</h1>
        <p className="m-0 mb-8 text-base text-zinc-400 sm:text-lg">That page does not exist.</p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amberAccent to-amberDeep px-6 py-3 text-sm font-semibold text-obsidian"
        >
          &larr; Back to Portfolio
        </Link>
      </main>
    </>
  );
}
