import Link from 'next/link';
import { SiteNav } from '@/components/SiteNav';

export default function NotFound() {
  return (
    <>
      <SiteNav variant="project" />
      <main className="mx-auto max-w-[1120px] px-6 py-40">
        <h1 className="m-0 mb-4 text-[clamp(38px,6vw,72px)] font-bold tracking-[-0.045em]">Page not found.</h1>
        <p className="m-0 mb-8 text-xl text-muted">That page does not exist.</p>
        <Link href="/" className="inline-flex min-h-[52px] items-center rounded-full bg-accent px-[30px] text-[17px] font-semibold text-onAccent">Back to the portfolio</Link>
      </main>
    </>
  );
}
