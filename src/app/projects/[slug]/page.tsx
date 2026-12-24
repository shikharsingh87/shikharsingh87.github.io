import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArchitectureDiagram } from '@/components/ArchitectureDiagram';
import { CardGlow } from '@/components/CardGlow';
import { JourneyFlow } from '@/components/JourneyFlow';
import { JsonLd } from '@/components/JsonLd';
import { SiteNav } from '@/components/SiteNav';
import { StatusBadge } from '@/components/StatusBadge';
import { TrackedLink } from '@/components/TrackedLink';
import { projects } from '@/data/projects';
import { SITE } from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = projects.find((x) => x.slug === params.slug);
  if (!p) return {};
  const url = `/projects/${p.slug}/`;
  return {
    title: p.title,
    description: p.outcome,
    alternates: { canonical: url },
    openGraph: {
      title: `${p.title} | ${SITE.fullName}`,
      description: p.outcome,
      url,
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${p.title} | ${SITE.fullName}`,
      description: p.outcome,
    },
  };
}

const H2 = 'rv m-0 mb-3 text-[clamp(32px,4.6vw,52px)] leading-[1.05] tracking-[-0.04em]';
const LEAD = 'rv m-0 mb-12 text-[19px] text-muted';
const EYEBROW = 'm-0 mb-5 text-sm uppercase tracking-[0.1em] text-accent';

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="m-0 flex list-none flex-col gap-3.5 p-0 text-[16.5px] leading-[1.55] text-muted">
      {items.map((t) => (
        <li key={t} className="flex gap-3">
          <span className="mt-[9px] h-2 w-2 flex-none rounded-full bg-accent" aria-hidden="true" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const i = projects.findIndex((x) => x.slug === params.slug);
  if (i < 0) notFound();
  const p = projects[i];
  const prev = projects[(i + projects.length - 1) % projects.length];
  const next = projects[(i + 1) % projects.length];

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        headline: p.title,
        description: p.outcome,
        url: `${SITE.url}/projects/${p.slug}/`,
        author: {
          '@type': 'Person',
          name: SITE.fullName,
          url: `${SITE.url}/`,
          sameAs: [SITE.linkedin, SITE.github],
        },
        keywords: [...p.tags, ...p.skills].join(', '),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Portfolio', item: `${SITE.url}/` },
          { '@type': 'ListItem', position: 2, name: p.section, item: `${SITE.url}/#work` },
          { '@type': 'ListItem', position: 3, name: p.title, item: `${SITE.url}/projects/${p.slug}/` },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={structuredData} />
      <div className="prog" aria-hidden="true" />
      <SiteNav variant="project" />

      <section className="relative -mt-[68px] overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,#000_35%,transparent_80%)]">
          <div className="hero-grid absolute inset-0 opacity-50" />
          <div className="blob -left-[100px] top-[60px] h-[480px] w-[480px] bg-accent" style={{ opacity: 'var(--blobA)' }} />
          <div className="blob -right-[60px] top-40 h-[420px] w-[420px] bg-accent2" style={{ opacity: 'var(--blobB)', animationDelay: '-6s' }} />
        </div>
        <div className="relative mx-auto flex max-w-[1120px] flex-col gap-6 px-6 pb-[72px] pt-40">
          <div className="flex flex-wrap items-center gap-2.5 text-[13px] text-muted">
            <Link href="/" className="transition-colors hover:text-ink">Portfolio</Link>
            <span aria-hidden="true">/</span>
            <span>{p.section}</span>
          </div>
          <div className="flex flex-wrap items-center gap-3.5">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-accent">
              Project {String(i + 1).padStart(2, '0')}
            </span>
            <StatusBadge status={p.status} />
          </div>
          <h1 className="m-0 max-w-[980px] text-balance text-[clamp(38px,6.4vw,80px)] font-bold leading-[1.03] tracking-[-0.045em]">{p.title}</h1>
          <p className="m-0 max-w-[780px] text-[clamp(19px,2.2vw,26px)] leading-[1.45] tracking-[-0.01em] text-muted">{p.outcome}</p>
          <ul className="m-0 mt-2 flex list-none flex-wrap gap-2 p-0">
            {p.stackChips.map((t) => (
              <li key={t} className="rounded-full border border-line bg-chip px-3.5 py-[7px] text-sm">{t}</li>
            ))}
          </ul>
        </div>
      </section>

      <main className="mx-auto flex max-w-[1120px] flex-col gap-[140px] px-6">
        <section className="grid gap-x-14 gap-y-12 md:grid-cols-2">
          <div className="rv">
            <h2 className={EYEBROW}>The problem</h2>
            <p className="m-0 text-pretty text-[clamp(22px,2.6vw,30px)] font-semibold leading-[1.4] tracking-[-0.025em]">{p.problem}</p>
          </div>
          <div className="rv">
            <h2 className={EYEBROW}>What I built</h2>
            <p className="m-0 mb-6 text-lg leading-[1.6] text-muted">{p.built}</p>
            <ul className="m-0 list-none border-t border-line p-0">
              {p.capabilities.map((c) => (
                <li key={c} className="flex gap-3.5 border-b border-line py-4 text-[16.5px] leading-normal">
                  <span className="mt-2 h-2 w-2 flex-none rounded-full bg-accent" aria-hidden="true" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section>
          <h2 className={H2}>User journey.</h2>
          <p className={LEAD}>From the first click to the final result.</p>
          <JourneyFlow steps={p.journey} />
        </section>

        <section>
          <h2 className={H2}>Architecture.</h2>
          <p className={LEAD}>How the pieces fit together.</p>
          <ArchitectureDiagram nodes={p.architecture.nodes} edges={p.architecture.edges} />
        </section>

        <section>
          <h2 className={H2}>Stack and why.</h2>
          <p className="rv m-0 mb-10 text-[19px] text-muted">Every component earns its place.</p>
          <div className="rv overflow-x-auto rounded-[28px] border border-line bg-glass shadow-soft">
            <table className="w-full min-w-[640px] border-collapse text-left text-[15.5px] leading-[1.55]">
              <thead>
                <tr className="text-[13px] uppercase tracking-[0.08em] text-muted">
                  <th scope="col" className="border-b border-line px-7 py-[18px] font-semibold">Component</th>
                  <th scope="col" className="border-b border-line px-7 py-[18px] font-semibold">What it does</th>
                  <th scope="col" className="border-b border-line px-7 py-[18px] font-semibold">Why I chose it</th>
                </tr>
              </thead>
              <tbody>
                {p.stack.map((r) => (
                  <tr key={r.component} className="row">
                    <th scope="row" className="border-b border-line px-7 py-5 align-top font-semibold tracking-[-0.01em]">{r.component}</th>
                    <td className="border-b border-line px-7 py-5 align-top">{r.role}</td>
                    <td className="border-b border-line px-7 py-5 align-top text-muted">{r.why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className={`${H2} !mb-10`}>Why it matters.</h2>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rv lift rounded-[32px] border border-line bg-glass p-9 shadow-soft">
              <h3 className="m-0 mb-5 text-[26px] tracking-[-0.03em]">For the business</h3>
              <Bullets items={p.businessImpact} />
            </div>
            <div className="rv lift rounded-[32px] border border-line bg-glass p-9 shadow-soft">
              <h3 className="m-0 mb-5 text-[26px] tracking-[-0.03em]">For engineers</h3>
              <Bullets items={p.engineeringHighlights} />
            </div>
          </div>
        </section>

        <section>
          <h2 className={`${EYEBROW} rv !mb-7`}>Skills demonstrated</h2>
          <ul className="rv m-0 flex list-none flex-wrap gap-3 p-0">
            {p.skills.map((k) => (
              <li key={k} className="rounded-full border border-line bg-glass px-[22px] py-3 text-lg font-semibold tracking-[-0.015em]">{k}</li>
            ))}
          </ul>
        </section>

        <nav aria-label="More projects" className="grid gap-5 pb-[120px] md:grid-cols-2">
          <TrackedLink
            href={`/projects/${prev.slug}/`}
            event={{ event: 'project_nav_click', direction: 'prev', from_slug: p.slug, to_slug: prev.slug }}
            className="card rv rounded-[28px] border border-line bg-glass px-8 py-7"
          >
            <div className="mb-2 text-sm text-muted">&larr; Previous project</div>
            <div className="text-2xl font-bold tracking-[-0.03em]">{prev.title}</div>
          </TrackedLink>
          <TrackedLink
            href={`/projects/${next.slug}/`}
            event={{ event: 'project_nav_click', direction: 'next', from_slug: p.slug, to_slug: next.slug }}
            className="card rv rounded-[28px] border border-line bg-glass px-8 py-7 text-right"
          >
            <div className="mb-2 text-sm text-muted">Next project &rarr;</div>
            <div className="text-2xl font-bold tracking-[-0.03em]">{next.title}</div>
          </TrackedLink>
        </nav>
      </main>

      <footer className="border-t border-line">
        <p className="mx-auto my-0 max-w-[1120px] px-6 py-8 text-center text-[13.5px] text-muted">{SITE.confidentiality}</p>
      </footer>
      <CardGlow />
    </>
  );
}
