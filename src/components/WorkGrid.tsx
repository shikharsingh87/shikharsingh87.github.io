'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import type { Project, Tag } from '@/data/types';
import { pushEvent } from '@/lib/analytics';
import { FILTERS, SECTIONS } from '@/lib/site';
import { ArrowRight } from './Icon';
import { StatusBadge } from './StatusBadge';

export function WorkGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<'All' | Tag>('All');
  const [query, setQuery] = useState('');

  const trimmed = query.trim().toLowerCase();

  const matches = useMemo(() => {
    return projects.filter((p) => {
      const okTag = filter === 'All' || p.tags.includes(filter);
      if (!okTag) return false;
      if (!trimmed) return true;
      const haystack = [
        p.title,
        p.outcome,
        p.section,
        p.status,
        ...p.stackChips,
        ...p.tags,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(trimmed);
    });
  }, [projects, filter, trimmed]);

  const counts = useMemo(() => {
    const map = new Map<'All' | Tag, number>();
    for (const f of FILTERS) {
      map.set(f, f === 'All' ? projects.length : projects.filter((p) => p.tags.includes(f)).length);
    }
    return map;
  }, [projects]);

  const number = (p: Project) => String(projects.indexOf(p) + 1).padStart(2, '0');
  const sections = SECTIONS.map((title) => ({
    title,
    items: matches.filter((p) => p.section === title),
  })).filter((s) => s.items.length > 0);

  const isFiltered = filter !== 'All' || trimmed.length > 0;

  useEffect(() => {
    if (!trimmed) return;
    const t = setTimeout(() => {
      pushEvent({ event: 'project_search', query_length: trimmed.length, result_count: matches.length });
    }, 600);
    return () => clearTimeout(t);
  }, [trimmed, matches.length]);

  return (
    <div>
      <div className="sticky top-[84px] z-10 mb-2 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div
          role="group"
          aria-label="Filter projects"
          className="no-scrollbar glass-edge flex max-w-full gap-1 overflow-x-auto rounded-full border border-line bg-nav p-[5px] backdrop-blur-[22px] backdrop-saturate-150"
        >
          {FILTERS.map((f) => {
            const on = f === filter;
            const count = counts.get(f) ?? 0;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={on}
                onClick={() => {
                  setFilter(f);
                  const nextCount = f === 'All' ? projects.length : projects.filter((p) => p.tags.includes(f)).length;
                  pushEvent({ event: 'filter_select', tag: f, result_count: nextCount });
                }}
                className={`inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full px-[16px] text-[14px] font-semibold transition-all ${
                  on
                    ? 'bg-ink text-bg shadow-sm'
                    : 'bg-transparent text-muted hover:bg-chip hover:text-ink'
                }`}
              >
                <span>{f}</span>
                <span className={`text-[11.5px] font-medium ${on ? 'opacity-75' : 'opacity-60'}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <label className="glass-edge relative flex w-full items-center rounded-full border border-line bg-nav px-4 backdrop-blur-[22px] backdrop-saturate-150 md:w-[260px]">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="flex-none text-muted"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.3-4.3" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects or stack..."
            aria-label="Search projects or stack"
            className="min-h-[50px] w-full bg-transparent px-3 text-[14px] text-ink placeholder:text-muted focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="rounded-full p-1 text-muted hover:text-ink"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          )}
        </label>
      </div>

      {isFiltered && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[14px] text-muted">
          <span>
            Showing <strong className="text-ink">{matches.length}</strong> of {projects.length}{' '}
            {projects.length === 1 ? 'project' : 'projects'}
          </span>
          <button
            type="button"
            onClick={() => { setFilter('All'); setQuery(''); }}
            className="rounded-full border border-line bg-chip px-3.5 py-1.5 text-[13px] font-semibold text-ink transition-colors hover:border-accent"
          >
            Reset filters
          </button>
        </div>
      )}

      {sections.length === 0 && (
        <div className="glass-edge mt-12 flex flex-col items-center gap-4 rounded-[28px] border border-line bg-glass px-6 py-16 text-center">
          <p className="m-0 text-lg font-semibold">No projects match your current filter.</p>
          <p className="m-0 text-sm text-muted">Try another tag or clear the search term.</p>
          <button
            type="button"
            onClick={() => { setFilter('All'); setQuery(''); }}
            className="mt-2 inline-flex min-h-[44px] items-center rounded-full bg-accent px-6 text-[14.5px] font-semibold text-onAccent"
          >
            Show all projects
          </button>
        </div>
      )}

      {sections.map((s) => (
        <div key={s.title} className="pt-14">
          <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-line pb-4">
            <h3 className="rv m-0 text-[clamp(24px,3vw,34px)] tracking-[-0.035em]">{s.title}</h3>
            <span className="text-[14px] font-medium text-muted">
              {s.items.length} {s.items.length === 1 ? 'project' : 'projects'}
            </span>
          </div>
          <div className="grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(min(440px,100%),1fr))]">
            {s.items.map((p, i) => (
              <Link
                key={p.slug}
                href={`/projects/${p.slug}/`}
                onClick={() =>
                  pushEvent({
                    event: 'project_card_click',
                    slug: p.slug,
                    title: p.title,
                    section: p.section,
                    status: p.status,
                    position: projects.indexOf(p) + 1,
                  })
                }
                className="card group flex min-h-[276px] flex-col gap-[18px] rounded-[28px] border border-line bg-glass p-7"
                style={{ animationDelay: `${i * 55}ms` }}
              >
                <div className="relative flex items-center justify-between">
                  <span className="font-mono text-[12.5px] font-semibold tracking-[0.08em] text-muted">
                    {number(p)}
                  </span>
                  <StatusBadge status={p.status} />
                </div>
                <h4 className="relative m-0 text-[25px] font-bold leading-[1.16] tracking-[-0.03em] transition-colors group-hover:text-accent">
                  {p.title}
                </h4>
                <p className="relative m-0 flex-1 text-[16px] leading-[1.6] text-muted">{p.outcome}</p>
                <div className="relative flex items-end justify-between gap-4 pt-1">
                  <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
                    {p.stackChips.map((t) => (
                      <li key={t} className="rounded-full border border-line bg-chip px-[11px] py-[4px] text-[12px] font-medium">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <span
                    className="go inline-flex h-11 w-11 flex-none items-center justify-center rounded-full border border-line bg-chip"
                    aria-hidden="true"
                  >
                    <ArrowRight />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
