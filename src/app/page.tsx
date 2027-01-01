import { AboutScrubText } from '@/components/AboutScrubText';
import { CopyEmailButton } from '@/components/CopyEmailButton';
import { DossierCard } from '@/components/DossierCard';
import { ExperienceCarousel } from '@/components/ExperienceCarousel';
import { ImpactStrip } from '@/components/ImpactStrip';
import { JsonLd } from '@/components/JsonLd';
import { RecruiterFaq } from '@/components/RecruiterFaq';
import { SiteNav } from '@/components/SiteNav';
import { TrackedAnchor } from '@/components/TrackedLink';
import { WorkGrid } from '@/components/WorkGrid';
import { projects } from '@/data/projects';
import {
  BUILD_STEPS,
  CERTIFICATIONS,
  EXPERIENCE,
  RECRUITER_FAQS,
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
        workLocation: [
          { '@type': 'City', name: 'Mumbai, India' },
        ],
        sameAs: [SITE.linkedin, SITE.github],
        worksFor: {
          '@type': 'Organization',
          name: 'Jio Financial Services',
          url: 'https://www.jiofinance.in',
        },
        alumniOf: [
          { '@type': 'CollegeOrUniversity', name: 'University of Mumbai' },
          { '@type': 'CollegeOrUniversity', name: 'Sant Gadge Maharaj College, Mumbai' },
        ],
        hasOccupation: EXPERIENCE.map((exp) => ({
          '@type': 'Role',
          roleName: exp.role,
          startDate: exp.period.split('–')[0].trim(),
        })),
        hasCredential: CERTIFICATIONS.map((cert) => ({
          '@type': 'EducationalOccupationalCredential',
          name: `${cert.title} (${cert.issuer}, ${cert.date})`,
          ...(cert.url ? { url: cert.url } : {}),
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
      {
        '@type': 'FAQPage',
        mainEntity: RECRUITER_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.a,
          },
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={structuredData} />
      <div className="prog" aria-hidden="true" />
      <SiteNav variant="home" />

      <main className="pb-12 pt-28">
        {/* HERO SECTION */}
        <section
          id="home"
          className="relative mx-auto flex max-w-6xl flex-col justify-between px-5 pb-4 pt-4 sm:px-8 sm:pb-6 sm:pt-5"
        >
          <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 py-1 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-5 lg:col-span-6">
              <h1 className="hero-rise text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.3rem]">
                Shikhar Singh <span className="font-normal text-zinc-500">—</span>
                <br />
                Turning complex fintech ops into{' '}
                <span className="hero-rise hero-d1 inline-block bg-gradient-to-r from-amberAccent via-amberWarm to-orange-400 bg-clip-text text-transparent">
                  shipped AI &amp; web systems.
                </span>
              </h1>
              <p className="hero-rise hero-d2 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">{SITE.subtitle}</p>
            </div>

            <div className="dossier-stage hero-rise hero-d3 flex justify-center pt-2 lg:col-span-6 lg:justify-center lg:pt-0">
              <DossierCard />
            </div>
          </div>

          <ImpactStrip />
        </section>

        {/* 1. SELECTED WORK (ALL 12 PROJECTS + LEVEL-2 CASE STUDY PAGES) */}
        <section id="work" className="mx-auto max-w-6xl px-5 pb-14 pt-6 sm:px-8 sm:pt-8">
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
          <div className="mx-auto mb-5 flex max-w-6xl flex-wrap items-end justify-between gap-2 px-5 sm:px-8">
            <div>
              <p className="mb-1 font-mono text-[11px] uppercase tracking-[0.2em] text-amberAccent/90">
                Credentials · {CERTIFICATIONS.length} Certificates
              </p>
              <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                Certifications &amp; Credentials ({CERTIFICATIONS.length})
              </h2>
            </div>
            <p className="text-xs text-zinc-400">Hover to pause · Click any verified certificate to open.</p>
          </div>

          <div className="marquee-wrapper marquee-mask w-full overflow-hidden py-2">
            <div className="marquee-track gap-5 px-4">
              {[...CERTIFICATIONS, ...CERTIFICATIONS].map((cert, i) => {
                const cardBody = (
                  <div className="flex h-full w-full flex-col overflow-hidden rounded-3xl">
                    {/* Top: Actual Certificate Image */}
                    <div className="relative h-[178px] w-full overflow-hidden bg-zinc-900">
                      {cert.image ? (
                        <img
                          src={cert.image}
                          alt={`${cert.title} certificate`}
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-800 via-slate-900 to-amberAccent/20 px-4 text-center">
                          <span className="rounded-full border border-amberAccent/40 bg-amberAccent/15 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-amberAccent">
                            {cert.issuer}
                          </span>
                          <span className="mt-2 font-mono text-xs text-zinc-300">Issued {cert.date}</span>
                        </div>
                      )}
                    </div>

                    {/* Bottom: Curved Overlapping Detail Panel (Travel-Card Style) */}
                    <div className="glass-surface relative -mt-5 flex flex-1 flex-col justify-between rounded-t-3xl border-t border-white/15 px-5 pb-4 pt-5">
                      <div>
                        <h3 className="whitespace-normal text-sm font-bold leading-snug text-zinc-100">
                          {cert.title}
                        </h3>
                        <p className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] text-zinc-400">
                          <span className="h-1.5 w-1.5 rounded-full bg-amberAccent" />
                          <span>{cert.issuer}</span>
                          <span>·</span>
                          <span>{cert.date}</span>
                        </p>
                      </div>

                      <div className="mt-4 flex items-end justify-between gap-2 border-t border-white/10 pt-3">
                        <div>
                          <div className="font-mono text-[9px] uppercase tracking-wider text-zinc-400">
                            Credential ID
                          </div>
                          <div className="font-mono text-xs font-semibold text-zinc-200">
                            {cert.credentialId || 'Verified'}
                          </div>
                        </div>
                        {cert.url ? (
                          <span className="inline-flex h-9 items-center gap-1 rounded-full bg-amberAccent px-3.5 font-mono text-[11px] font-bold text-black transition group-hover:scale-105">
                            Verify ↗
                          </span>
                        ) : (
                          <span className="inline-flex h-9 items-center rounded-full border border-white/15 px-3 font-mono text-[10px] text-zinc-400">
                            Issued
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );

                return cert.url ? (
                  <TrackedAnchor
                    key={`${cert.title}-${i}`}
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    event={{
                      event: 'cta_click',
                      target: 'certification',
                      location: 'certifications',
                      label: cert.title,
                      destination: cert.url,
                    }}
                    className="group glass-surface flex w-[280px] shrink-0 flex-col overflow-hidden rounded-3xl border border-white/15 shadow-lg transition hover:-translate-y-1 hover:border-amberAccent/60 sm:w-[300px]"
                  >
                    {cardBody}
                  </TrackedAnchor>
                ) : (
                  <div
                    key={`${cert.title}-${i}`}
                    className="group glass-surface flex w-[280px] shrink-0 flex-col overflow-hidden rounded-3xl border border-white/15 shadow-lg sm:w-[300px]"
                  >
                    {cardBody}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. WHAT I HAVE DELIVERED (7-CARD MANUAL CAROUSEL) */}
        <section id="experience" className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
          <ExperienceCarousel />
        </section>

        {/* 5. HOW I BUILD */}
        <section id="approach" className="mx-auto max-w-6xl border-t border-white/10 px-5 py-14 sm:px-8">
          <div className="mb-8">
            <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-amberAccent/90">
              03 · How I Build
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Calm systems, measurable outcomes.
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {BUILD_STEPS.map((s, idx) => (
              <div key={s.step} className={`reveal delay-${idx % 3} glass-surface rounded-2xl border border-white/10 p-6`}>
                <div className="mb-2 font-mono text-[11px] text-amberAccent">{s.step}</div>
                <p className="text-xs leading-relaxed text-zinc-300 sm:text-sm">{s.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 6. TOOLKIT */}
        <section id="toolkit" className="mx-auto max-w-6xl border-t border-white/10 px-5 py-14 sm:px-8">
          <div className="mb-8">
            <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-amberAccent/90">
              04 · Toolkit
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">Stack &amp; Systems</h2>
          </div>

          <div className="glass-surface reveal grid grid-cols-1 divide-y divide-white/10 rounded-2xl border border-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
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

        {/* 7. ABOUT */}
        <section id="about" className="mx-auto max-w-6xl border-t border-white/10 px-5 py-14 sm:px-8">
          <div className="mb-6">
            <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-amberAccent/90">
              05 · About
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Product, AI &amp; delivery.
            </h2>
          </div>
          <div className="glass-surface reveal rounded-2xl border border-white/10 p-6 sm:p-8">
            <AboutScrubText text={SITE.aboutPrimary} />
            <p className="mt-4 text-sm leading-relaxed text-zinc-400">{SITE.aboutSecondary}</p>
          </div>
        </section>

        {/* 8. RECRUITER & AI SEARCH FAQ */}
        <section id="faq" className="mx-auto max-w-6xl border-t border-white/10 px-5 py-14 sm:px-8">
          <div className="mb-6">
            <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-amberAccent/90">
              06 · Executive FAQ
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Quick answers for hiring teams.
            </h2>
          </div>
          <RecruiterFaq />
        </section>

        {/* 7. FOOTER */}
        <footer id="contact" className="mx-auto mt-6 max-w-6xl border-t border-white/10 px-5 pb-8 pt-12 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <div className="text-lg font-semibold text-white">{SITE.fullName}</div>
              <p className="mt-1 text-xs text-zinc-400">
                {SITE.location} · Senior AI &amp; MarTech leadership.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <TrackedAnchor
                href={`mailto:${SITE.email}`}
                event={{ event: 'cta_click', target: 'email', location: 'footer', destination: `mailto:${SITE.email}` }}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amberAccent to-amberDeep px-4 py-2 text-xs font-semibold text-obsidian transition-opacity hover:opacity-95"
              >
                {SITE.email}
              </TrackedAnchor>
              <CopyEmailButton
                location="footer"
                className="glass-surface inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-xs text-zinc-200 transition-colors hover:text-amberAccent"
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
            <span>© 2026 {SITE.fullName} · {SITE.location}</span>
            <span>{SITE.confidentiality}</span>
          </div>
        </footer>
      </main>
    </>
  );
}
