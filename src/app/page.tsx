import { CardGlow } from '@/components/CardGlow';
import { ArrowRight, Icon } from '@/components/Icon';
import { JsonLd } from '@/components/JsonLd';
import { SiteNav } from '@/components/SiteNav';
import { TrackedAnchor } from '@/components/TrackedLink';
import { WorkGrid } from '@/components/WorkGrid';
import { projects } from '@/data/projects';
import { PRINCIPLES, SITE, TICKER } from '@/lib/site';

const BTN =
  'inline-flex min-h-[52px] items-center gap-2.5 rounded-full px-[30px] text-[16.5px] font-semibold transition-transform hover:-translate-y-0.5';

export default function Home() {
  const live = projects.filter((p) => p.status === 'Live').length;
  const builtOrDesigned = projects.length - live;
  const hasEmail = !SITE.email.startsWith('[YOUR');
  const hasLinkedIn = !SITE.linkedin.startsWith('[YOUR');

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${SITE.url}/#person`,
        name: SITE.fullName,
        jobTitle: SITE.role,
        url: `${SITE.url}/`,
        sameAs: [SITE.linkedin, SITE.github],
        knowsAbout: TICKER,
        ...(hasEmail ? { email: `mailto:${SITE.email}` } : {}),
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE.url}/#website`,
        name: `${SITE.fullName} — AI & Automation Portfolio`,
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
        name: 'AI and Automation Projects',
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

      <section id="top" className="relative -mt-[68px] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,#000_35%,transparent_80%)]"
        >
          <div className="hero-grid absolute inset-0 opacity-60" />
          <div className="blob -left-[120px] top-10 h-[520px] w-[520px] bg-accent" style={{ opacity: 'var(--blobA)' }} />
          <div
            className="blob -right-20 top-[160px] h-[480px] w-[480px] bg-accent2"
            style={{ opacity: 'var(--blobB)', animationDelay: '-6s' }}
          />
        </div>

        <div className="relative mx-auto flex max-w-[1120px] flex-col gap-8 px-6 pb-[76px] pt-[164px]">
          <div className="hero-rise glass-edge inline-flex items-center gap-2.5 self-start rounded-full border border-line bg-glass px-4 py-2 text-[13.5px] font-medium text-muted backdrop-blur-xl">
            <span className="dot h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            {SITE.role}
          </div>

          <h1 className="hero-rise hero-d1 m-0 max-w-[1040px] text-balance text-[clamp(40px,6.8vw,86px)] font-bold leading-[1.02] tracking-[-0.045em]">
            I turn manual business processes into{' '}
            <span className="shine">AI-assisted automations</span>, built on Google Cloud.
          </h1>

          <p className="hero-rise hero-d2 m-0 max-w-[660px] text-[clamp(17px,1.9vw,20px)] leading-[1.6] text-muted">
            {SITE.description}
          </p>

          <div className="hero-rise hero-d2 flex flex-wrap gap-3">
            <TrackedAnchor
              href="#work"
              event={{ event: 'cta_click', target: 'explore_projects', location: 'hero' }}
              className={`${BTN} bg-accent text-onAccent shadow-soft`}
            >
              Explore projects
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 5v14M6 13l6 6 6-6" />
              </svg>
            </TrackedAnchor>
            <TrackedAnchor
              href={hasEmail ? `mailto:${SITE.email}` : '#contact'}
              event={{ event: 'cta_click', target: 'contact_hero', location: 'hero' }}
              className={`${BTN} glass-edge border border-line bg-glass backdrop-blur-xl hover:border-accent`}
            >
              Get in touch
            </TrackedAnchor>
          </div>

          <dl className="hero-rise hero-d3 m-0 mt-10 grid gap-4 md:grid-cols-3">
            <div className="glass-edge rounded-[24px] border border-line bg-glass p-6 backdrop-blur-xl">
              <dd className="m-0 text-[52px] font-bold leading-none tracking-[-0.04em]">{projects.length}</dd>
              <dt className="mt-2.5 text-[14.5px] text-muted">Case studies documented</dt>
            </div>
            <div className="glass-edge rounded-[24px] border border-line bg-glass p-6 backdrop-blur-xl">
              <dd className="m-0 text-[52px] font-bold leading-none tracking-[-0.04em] text-accent">{live}</dd>
              <dt className="mt-2.5 text-[14.5px] text-muted">
                Live in production <span className="opacity-70">· {builtOrDesigned} built / designed</span>
              </dt>
            </div>
            <div className="glass-edge rounded-[24px] border border-line bg-glass p-6 backdrop-blur-xl">
              <dd className="m-0 pt-1 text-[24px] font-bold leading-[1.2] tracking-[-0.02em]">
                Google Cloud <span className="text-accent">+</span> Gemini
              </dd>
              <dt className="mt-3 text-[14.5px] text-muted">Primary architecture stack</dt>
            </div>
          </dl>
        </div>
      </section>

      <div aria-hidden="true" className="overflow-hidden border-y border-line py-[22px] [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div className="mq">
          {[...TICKER, ...TICKER].map((t, i) => (
            <span key={i} className="whitespace-nowrap text-[19px] font-semibold tracking-[-0.02em] text-muted">
              {t}
            </span>
          ))}
        </div>
      </div>

      <section id="how" className="mx-auto max-w-[1120px] px-6 pb-10 pt-[112px]">
        <div className="rv mb-12 flex flex-col gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Approach</span>
          <h2 className="m-0 text-[clamp(32px,4.6vw,52px)] leading-[1.05] tracking-[-0.04em]">How I build.</h2>
          <p className="m-0 max-w-[620px] text-[19px] leading-normal text-muted">
            Four principles tie every automation and platform together.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-6">
          {PRINCIPLES.map((p) => (
            <div
              key={p.n}
              className={`tile rv flex min-h-[256px] flex-col justify-between gap-8 rounded-[32px] border border-line bg-glass p-8 ${p.span}`}
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-line bg-chip text-accent">
                  <Icon name={p.icon} size={24} stroke={1.8} />
                </span>
                <span className="font-mono text-[13px] font-semibold text-muted">{p.n}</span>
              </div>
              <div>
                <h3 className="m-0 mb-2.5 text-[25px] leading-[1.15] tracking-[-0.03em]">{p.title}</h3>
                <p className="m-0 max-w-[440px] text-[16px] leading-[1.6] text-muted">{p.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="work" className="mx-auto max-w-[1120px] px-6 pb-6 pt-[104px]">
        <div className="rv mb-8 flex flex-col gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Selected Work</span>
          <h2 className="m-0 text-[clamp(32px,4.6vw,52px)] leading-[1.05] tracking-[-0.04em]">The work.</h2>
          <p className="m-0 max-w-[620px] text-[19px] leading-normal text-muted">
            Twelve projects, from live automations to designed platforms.
          </p>
        </div>
        <WorkGrid projects={projects} />
      </section>

      <footer id="contact" className="mx-auto max-w-[1120px] px-6 pb-10 pt-[112px]">
        <div className="glass-edge rv relative overflow-hidden rounded-[40px] border border-line bg-glass p-[clamp(32px,6vw,72px)]">
          <div aria-hidden="true" className="blob -right-[120px] -top-40 h-[420px] w-[420px] bg-accent" style={{ opacity: 'var(--blobA)' }} />
          <div className="relative">
            <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.14em] text-accent">Contact</span>
            <h2 className="m-0 mb-5 max-w-[760px] text-balance text-[clamp(32px,5vw,60px)] leading-[1.05] tracking-[-0.04em]">
              Have a manual process worth removing?
            </h2>
            <p className="m-0 mb-8 max-w-[620px] text-lg leading-[1.65] text-muted">{SITE.about}</p>
            <div className="flex flex-wrap gap-3">
              <TrackedAnchor
                href={hasEmail ? `mailto:${SITE.email}` : '#contact'}
                event={{ event: 'cta_click', target: 'email', location: 'footer' }}
                aria-disabled={!hasEmail}
                className={`${BTN} bg-accent text-onAccent ${!hasEmail ? 'opacity-90' : ''}`}
              >
                {hasEmail ? 'Email me' : 'Email (add in site.ts)'} <ArrowRight />
              </TrackedAnchor>
              <TrackedAnchor
                href={hasLinkedIn ? SITE.linkedin : '#contact'}
                event={{ event: 'cta_click', target: 'linkedin', location: 'footer' }}
                target={hasLinkedIn ? '_blank' : undefined}
                rel={hasLinkedIn ? 'noreferrer' : undefined}
                aria-disabled={!hasLinkedIn}
                className={`${BTN} border border-line bg-chip hover:border-accent`}
              >
                {hasLinkedIn ? 'LinkedIn' : 'LinkedIn (add in site.ts)'}
              </TrackedAnchor>
            </div>
          </div>
        </div>
        <p className="mb-0 mt-8 text-center text-[13.5px] text-muted">{SITE.confidentiality}</p>
      </footer>

      <CardGlow />
    </>
  );
}
