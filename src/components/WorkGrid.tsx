'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import type { Project, Tag } from '@/data/types';
import { pushEvent } from '@/lib/analytics';
import { FILTERS } from '@/lib/site';
import { CaseArtwork } from './CaseArtwork';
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
      const haystack = [p.title, p.outcome, p.section, p.status, ...p.stackChips, ...p.tags]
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
      {/* Filter Pills + Search Bar */}
      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div
          role="group"
          aria-label="Filter projects"
          className="glass-surface no-scrollbar flex max-w-full gap-1 overflow-x-auto rounded-full border border-white/10 p-1"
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
                  pushEvent({ event: 'filter_select', tag: f, result_count: count });
                }}
                className={`inline-flex min-h-9 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-xs font-medium transition-all ${
                  on
                    ? 'bg-gradient-to-r from-amberAccent to-amberDeep font-semibold text-obsidian'
                    : 'text-zinc-400 hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                <span>{f}</span>
                <span className={`font-mono text-[10px] ${on ? 'opacity-80' : 'opacity-60'}`}>{count}</span>
              </button>
            );
          })}
        </div>

        <label className="glass-surface relative flex w-full items-center rounded-full border border-white/10 px-3.5 md:w-[250px]">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="flex-none text-zinc-400"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.3-4.3" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 12 case studies..."
            aria-label="Search 12 case studies"
            className="min-h-[40px] w-full bg-transparent px-2.5 text-xs text-white placeholder:text-zinc-500 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="rounded-full p-1 text-zinc-400 hover:text-white"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          )}
        </label>
      </div>

      {isFiltered && (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-400">
          <span>
            Showing <strong className="text-white">{matches.length}</strong> of {projects.length} projects
          </span>
          <button
            type="button"
            onClick={() => {
              setFilter('All');
              setQuery('');
            }}
            className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 font-mono text-[11px] text-zinc-200 transition-colors hover:border-amberAccent/50"
          >
            Reset filters
          </button>
        </div>
      )}

      {matches.length === 0 ? (
        <div className="glass-surface flex flex-col items-center gap-3 rounded-2xl border border-white/10 px-6 py-14 text-center">
          <p className="m-0 text-sm font-semibold text-white">No projects match your current filter.</p>
          <p className="m-0 text-xs text-zinc-400">Try another tag or clear your search term.</p>
          <button
            type="button"
            onClick={() => {
              setFilter('All');
              setQuery('');
            }}
            className="mt-1 rounded-full bg-gradient-to-r from-amberAccent to-amberDeep px-4 py-2 text-xs font-semibold text-obsidian"
          >
            Show all {projects.length} projects
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {matches.map((p) => {
            const globalIdx = projects.indexOf(p);
            const num = String(globalIdx + 1).padStart(2, '0');
            return (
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
                    position: globalIdx + 1,
                  })
                }
                className="case-card glass-surface group flex min-h-[225px] flex-col overflow-hidden rounded-2xl border border-white/10 transition-all hover:border-amberAccent/45 sm:flex-row"
              >
                <div className="relative z-10 flex flex-col justify-between p-5 sm:w-[63%] sm:p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-amberAccent">
                        {num} · {p.section}
                      </span>
                      <StatusBadge status={p.status} />
                    </div>
                    <h3 className="mt-2 text-base font-semibold leading-snug tracking-tight text-white transition-colors group-hover:text-amberAccent sm:text-lg">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-400">{p.outcome}</p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
                    <div className="flex flex-wrap gap-1.5">
                      {p.stackChips.slice(0, 3).map((t) => (
                        <span key={t} className="stack-pill rounded-full px-2 py-0.5 font-mono text-[10px]">
                          {t}
                        </span>
                      ))}
                    </div>
                    <span className="shrink-0 font-mono text-[11px] text-amberAccent transition-transform group-hover:translate-x-0.5">
                      Case Study →
                    </span>
                  </div>
                </div>

                <div className="relative flex min-h-[140px] shrink-0 items-center justify-center overflow-hidden bg-[#090a0e] sm:min-h-full sm:w-[37%]">
                  <div className="case-art h-full w-full">
                    <CaseArtwork index={globalIdx} />
                  </div>
                  <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-l from-transparent via-transparent to-[#0d0e12]/90 sm:block" />
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
