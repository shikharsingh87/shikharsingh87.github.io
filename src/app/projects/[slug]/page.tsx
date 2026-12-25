import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArchitectureDiagram } from '@/components/ArchitectureDiagram';
import { CaseArtwork } from '@/components/CaseArtwork';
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

const H2 = 'rv m-0 mb-3 text-[clamp(28px,4vw,44px)] font-semibold leading-[1.08] tracking-[-0.035em] text-white';
const LEAD = 'rv m-0 mb-10 text-base sm:text-lg text-zinc-400';
const EYEBROW = 'm-0 mb-4 font-mono text-xs uppercase tracking-[0.16em] text-amberAccent';

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="m-0 flex list-none flex-col gap-3 p-0 text-sm leading-relaxed text-zinc-300">
      {items.map((t) => (
        <li key={t} className="flex gap-2.5">
          <span className="mt-1 text-amberAccent" aria-hidden="true">▸</span>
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

      <main className="mx-auto max-w-5xl px-5 pb-20 pt-24 sm:px-8 sm:pt-28">
        <div className="mb-8 flex items-center gap-2 font-mono text-xs text-zinc-400">
          <TrackedLink
            href="/#work"
            event={{ event: 'project_nav_click', direction: 'back', from_slug: p.slug, to_slug: 'home' }}
            className="inline-flex items-center gap-2 transition-colors hover:text-amberAccent"
          >
            <span>&larr;</span>
            <span>Back to Portfolio</span>
          </TrackedLink>
          <span aria-hidden="true">/</span>
          <span className="text-zinc-500">{p.section}</span>
        </div>

        {/* Hero Banner Card */}
        <section className="glass-surface mb-14 grid grid-cols-1 overflow-hidden rounded-3xl border border-white/10 md:grid-cols-12">
          <div className="flex flex-col justify-center p-7 sm:p-10 md:col-span-8">
            <div className="mb-3 flex flex-wrap items-center gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-amberAccent">
                Case Study {String(i + 1).padStart(2, '0')} · {p.section}
              </span>
              <StatusBadge status={p.status} />
            </div>
            <h1 className="m-0 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
              {p.title}
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">{p.outcome}</p>
            <ul className="m-0 mt-5 flex list-none flex-wrap gap-2 p-0">
              {p.stackChips.map((t) => (
                <li key={t} className="stack-pill rounded-full px-3 py-1 font-mono text-[11px]">
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex min-h-[200px] items-center justify-center border-t border-white/10 bg-[#090a0e] p-4 md:col-span-4 md:border-l md:border-t-0">
            <CaseArtwork index={i} />
          </div>
        </section>

        <div className="flex flex-col gap-20">
          <section id="problem" className="grid gap-x-12 gap-y-10 md:grid-cols-2">
            <div className="rv glass-surface rounded-2xl border border-white/10 p-6 sm:p-7">
              <h2 className={EYEBROW}>The problem</h2>
              <p className="m-0 text-lg font-medium leading-relaxed text-white sm:text-xl">{p.problem}</p>
            </div>
            <div className="rv glass-surface rounded-2xl border border-white/10 p-6 sm:p-7">
              <h2 className={EYEBROW}>What I built</h2>
              <p className="m-0 mb-5 text-sm leading-relaxed text-zinc-300 sm:text-base">{p.built}</p>
              <ul className="m-0 list-none border-t border-white/10 p-0">
                {p.capabilities.map((c) => (
                  <li key={c} className="flex gap-2.5 border-b border-white/10 py-3 text-xs leading-relaxed text-zinc-300 last:border-b-0 sm:text-sm">
                    <span className="mt-1 text-amberAccent" aria-hidden="true">▸</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section id="journey">
            <h2 className={H2}>User journey.</h2>
            <p className={LEAD}>From the first trigger to the final result.</p>
            <JourneyFlow steps={p.journey} />
          </section>

          <section id="architecture">
            <h2 className={H2}>Architecture.</h2>
            <p className={LEAD}>How the pieces fit together.</p>
            <ArchitectureDiagram nodes={p.architecture.nodes} edges={p.architecture.edges} />
          </section>

          <section id="stack">
            <h2 className={H2}>Stack and why.</h2>
            <p className={LEAD}>Every component earns its place.</p>
            <div className="rv glass-surface overflow-x-auto rounded-2xl border border-white/10">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm leading-relaxed">
                <thead>
                  <tr className="font-mono text-[11px] uppercase tracking-[0.12em] text-amberAccent">
                    <th scope="col" className="border-b border-white/10 px-6 py-4 font-semibold">Component</th>
                    <th scope="col" className="border-b border-white/10 px-6 py-4 font-semibold">What it does</th>
                    <th scope="col" className="border-b border-white/10 px-6 py-4 font-semibold">Why I chose it</th>
                  </tr>
                </thead>
                <tbody>
                  {p.stack.map((r) => (
                    <tr key={r.component} className="row">
                      <th scope="row" className="border-b border-white/10 px-6 py-4 align-top font-semibold text-white">
                        {r.component}
                      </th>
                      <td className="border-b border-white/10 px-6 py-4 align-top text-zinc-300">{r.role}</td>
                      <td className="border-b border-white/10 px-6 py-4 align-top text-zinc-400">{r.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="impact">
            <h2 className={H2}>Why it matters.</h2>
            <p className={LEAD}>Business outcomes and engineering rigor.</p>
            <div className="grid gap-5 md:grid-cols-2">
              <div className="rv lift glass-surface rounded-2xl border border-white/10 p-6 sm:p-7">
                <h3 className="m-0 mb-4 text-lg font-semibold text-white">For the business</h3>
                <Bullets items={p.businessImpact} />
              </div>
              <div className="rv lift glass-surface rounded-2xl border border-white/10 p-6 sm:p-7">
                <h3 className="m-0 mb-4 text-lg font-semibold text-white">For engineers</h3>
                <Bullets items={p.engineeringHighlights} />
              </div>
            </div>
          </section>

          <section id="skills">
            <h2 className={`${EYEBROW} rv`}>Skills demonstrated</h2>
            <ul className="rv m-0 flex list-none flex-wrap gap-2 p-0">
              {p.skills.map((k) => (
                <li key={k} className="stack-pill rounded-full px-3.5 py-1.5 font-mono text-xs">
                  {k}
                </li>
              ))}
            </ul>
          </section>

          <nav aria-label="More projects" className="grid gap-4 border-t border-white/10 pt-8 md:grid-cols-2">
            <TrackedLink
              href={`/projects/${prev.slug}/`}
              event={{ event: 'project_nav_click', direction: 'prev', from_slug: p.slug, to_slug: prev.slug }}
              className="lift glass-surface rounded-2xl border border-white/10 px-6 py-5"
            >
              <div className="mb-1 font-mono text-xs text-zinc-400">&larr; Previous project</div>
              <div className="text-lg font-semibold text-white">{prev.title}</div>
            </TrackedLink>
            <TrackedLink
              href={`/projects/${next.slug}/`}
              event={{ event: 'project_nav_click', direction: 'next', from_slug: p.slug, to_slug: next.slug }}
              className="lift glass-surface rounded-2xl border border-white/10 px-6 py-5 text-right"
            >
              <div className="mb-1 font-mono text-xs text-zinc-400">Next project &rarr;</div>
              <div className="text-lg font-semibold text-white">{next.title}</div>
            </TrackedLink>
          </nav>
        </div>
      </main>

      <footer className="border-t border-white/10">
        <p className="mx-auto my-0 max-w-5xl px-5 py-8 text-center font-mono text-xs text-zinc-500">
          {SITE.confidentiality}
        </p>
      </footer>
    </>
  );
}
