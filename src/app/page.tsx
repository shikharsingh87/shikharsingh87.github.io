import { CopyEmailButton } from '@/components/CopyEmailButton';
import { DossierCard } from '@/components/DossierCard';
import { ImpactStrip } from '@/components/ImpactStrip';
import { JsonLd } from '@/components/JsonLd';
import { SiteNav } from '@/components/SiteNav';
import { TrackedAnchor } from '@/components/TrackedLink';
import { WorkGrid } from '@/components/WorkGrid';
import { projects } from '@/data/projects';
import {
  BUILD_STEPS,
  CERTIFICATIONS,
  EXPERIENCE,
  PRESS_LINKS,
  SITE,
  TICKER,
  TOOLKIT,
} from '@/lib/site';

export default function Home() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${SITE.url}/#person`,
        name: SITE.fullName,
        jobTitle: SITE.role,
        email: `mailto:${SITE.email}`,
        url: `${SITE.url}/`,
        sameAs: [SITE.linkedin, SITE.github],
        worksFor: {
          '@type': 'Organization',
          name: 'Jio Financial Services',
          url: 'https://www.jiofinance.in',
        },
        hasOccupation: EXPERIENCE.map((exp) => ({
          '@type': 'Role',
          roleName: exp.role,
          startDate: exp.period.split('–')[0].trim(),
        })),
        hasCredential: CERTIFICATIONS.map((cert) => ({
          '@type': 'EducationalOccupationalCredential',
          name: cert,
        })),
        knowsAbout: [
          ...TICKER,
          'Digital Automation',
          'Applied AI',
          'GA4',
          'Google Tag Manager',
          'Clickstream Analytics',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE.url}/#website`,
        name: `${SITE.fullName} — Portfolio 2026`,
        url: `${SITE.url}/`,
        description: SITE.description,
        publisher: { '@id': `${SITE.url}/#person` },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${SITE.url}/#profile`,
        url: `${SITE.url}/`,
        mainEntity: { '@id': `${SITE.url}/#person` },
      },
      {
        '@type': 'ItemList',
        name: 'Shipped Systems & Case Studies',
        numberOfItems: projects.length,
        itemListElement: projects.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: p.title,
          url: `${SITE.url}/projects/${p.slug}/`,
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={structuredData} />
      <div className="prog" aria-hidden="true" />
      <SiteNav variant="home" />

      <main className="pb-12 pt-24 sm:pt-28">
        {/* HERO SECTION */}
        <section
          id="home"
          className="relative mx-auto flex min-h-[calc(100vh-7rem)] max-w-6xl flex-col justify-between overflow-x-clip px-5 pb-10 pt-6 sm:px-8"
        >
          <div className="mx-auto my-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 py-4 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-5 lg:col-span-6">
              <h1 className="text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.3rem]">
                Shikhar Singh <span className="font-normal text-zinc-500">—</span>
                <br />
                Turning complex fintech ops into{' '}
                <span className="bg-gradient-to-r from-amberAccent via-amberWarm to-orange-400 bg-clip-text text-transparent">
                  shipped AI &amp; web systems.
                </span>
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">{SITE.subtitle}</p>
            </div>

            <div className="dossier-stage flex justify-center pt-8 lg:col-span-6 lg:justify-end lg:pt-2">
              <DossierCard />
            </div>
          </div>

          <ImpactStrip />
        </section>

        {/* 1. THE PLATFORM IN THE PRESS */}
        <section id="press" className="mx-auto max-w-6xl px-5 py-4 sm:px-8">
          <div className="glass-surface rounded-2xl border border-white/10 px-4 py-3 sm:px-5">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-0">
              <div className="shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-amberAccent lg:border-r lg:border-white/10 lg:pr-5">
                The Platform in the Press
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-4 lg:flex lg:flex-1 lg:items-center lg:gap-0 lg:divide-x lg:divide-white/10">
                {PRESS_LINKS.map((item, idx) => (
                  <TrackedAnchor
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    event={{ event: 'press_link_click', label: item.label, destination: item.href }}
                    className={`group flex min-w-0 items-center justify-between gap-2 text-xs text-zinc-300 transition-colors hover:text-amberAccent lg:flex-1 ${
                      idx === PRESS_LINKS.length - 1 ? 'lg:pl-5' : 'lg:px-5'
                    }`}
                  >
                    <span className="truncate">
                      <span className="mr-1.5 font-mono text-[10px] text-zinc-500">{item.tag}</span>
                      {item.label}
                    </span>
                    <span className="shrink-0 font-mono text-[11px] text-zinc-500 group-hover:text-amberAccent">
                      {item.action} ↗
                    </span>
                  </TrackedAnchor>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 2. SELECTED WORK (ALL 12 PROJECTS + LEVEL-2 CASE STUDY PAGES) */}
        <section id="work" className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
          <div className="mb-8">
            <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-amberAccent/90">
              01 · Selected Work
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Shipped Systems &amp; Case Studies
            </h2>
          </div>
          <WorkGrid projects={projects} />
        </section>

        {/* 3. CERTIFICATIONS & CREDENTIALS */}
        <section id="certifications" className="border-y border-white/[0.06] bg-white/[0.01] py-10">
          <div className="mx-auto mb-5 max-w-6xl px-5 sm:px-8">
            <p className="mb-1 font-mono text-[11px] uppercase tracking-[0.2em] text-amberAccent/90">Credentials</p>
            <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
              Certifications &amp; Credentials
            </h2>
          </div>

          <div className="marquee-wrapper marquee-mask w-full overflow-hidden">
            <div className="marquee-track gap-4 px-4">
              {[...CERTIFICATIONS, ...CERTIFICATIONS].map((cert, i) => (
                <div
                  key={`${cert}-${i}`}
                  className="glass-surface flex shrink-0 items-center gap-3 rounded-xl px-4 py-2.5"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-amberAccent" />
                  <span className="whitespace-nowrap text-xs font-medium text-zinc-200">{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. WHAT I HAVE DELIVERED */}
        <section id="experience" className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
          <div className="mb-8">
            <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-amberAccent/90">
              02 · What I Have Delivered
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Organizations &amp; Impact
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {EXPERIENCE.map((exp) => (
              <div key={exp.company} className="glass-surface rounded-2xl border border-white/10 p-6">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-amberAccent">
                    {exp.period}
                  </span>
                  <span className="stack-pill rounded-full px-2 py-0.5 font-mono text-[10px]">{exp.city}</span>
                </div>
                <h3 className="text-base font-semibold text-white sm:text-lg">{exp.company}</h3>
                <p className="mt-0.5 text-xs text-zinc-400">{exp.role}</p>
                <ul className="mt-4 list-none space-y-2.5 p-0 text-xs leading-relaxed text-zinc-300">
                  {exp.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <span className="mt-0.5 text-amberAccent">▸</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 5. HOW I BUILD + ABOUT */}
        <section id="about" className="mx-auto max-w-6xl border-t border-white/10 px-5 py-14 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-amberAccent/90">
                03 · How I Build
              </p>
              <h2 className="mb-6 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Calm systems, measurable outcomes.
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {BUILD_STEPS.map((s) => (
                  <div key={s.step} className="glass-surface rounded-2xl p-5">
                    <div className="mb-2 font-mono text-[11px] text-amberAccent">{s.step}</div>
                    <p className="text-xs leading-relaxed text-zinc-300">{s.body}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-5">
              <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-amberAccent/90">
                04 · About
              </p>
              <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">{SITE.aboutPrimary}</p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">{SITE.aboutSecondary}</p>
            </div>
          </div>
        </section>

        {/* 6. 3-COLUMN TOOLKIT STRIP */}
        <section id="toolkit" className="mx-auto max-w-6xl border-t border-white/10 px-5 py-14 sm:px-8">
          <div className="mb-8">
            <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-amberAccent/90">
              05 · Toolkit
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">Stack &amp; Systems</h2>
          </div>

          <div className="glass-surface grid grid-cols-1 divide-y divide-white/10 rounded-2xl border border-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
            {TOOLKIT.map((col) => (
              <div key={col.title} className="p-6 sm:p-7">
                <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-amberAccent">{col.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {col.items.map((item) => (
                    <span key={item} className="stack-pill rounded-full px-2.5 py-1 font-mono text-[11px]">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 7. FOOTER */}
        <footer id="contact" className="mx-auto mt-6 max-w-6xl border-t border-white/10 px-5 pb-8 pt-12 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <div className="text-lg font-semibold text-white">{SITE.fullName}</div>
              <p className="mt-1 text-xs text-zinc-400">
                {SITE.location} · Open to Dubai &amp; senior leadership roles.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <CopyEmailButton
                location="footer"
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-amberAccent to-amberDeep px-4 py-2 text-xs font-semibold text-obsidian transition-opacity hover:opacity-95"
              />
              <TrackedAnchor
                href={SITE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                event={{ event: 'cta_click', target: 'linkedin', location: 'footer', destination: SITE.linkedin }}
                className="glass-surface rounded-xl px-4 py-2 text-xs text-zinc-200 transition-colors hover:text-amberAccent"
              >
                LinkedIn ↗
              </TrackedAnchor>
              <TrackedAnchor
                href={SITE.github}
                target="_blank"
                rel="noopener noreferrer"
                event={{ event: 'cta_click', target: 'github', location: 'footer', destination: SITE.github }}
                className="glass-surface rounded-xl px-4 py-2 text-xs text-zinc-200 transition-colors hover:text-amberAccent"
              >
                GitHub ↗
              </TrackedAnchor>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/[0.06] pt-6 font-mono text-[11px] text-zinc-500 sm:flex-row">
            <span>© 2026 {SITE.fullName} · shikharsingh87.github.io</span>
            <span>{SITE.confidentiality}</span>
          </div>
        </footer>
      </main>
    </>
  );
}
