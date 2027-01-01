'use client';

import { useEffect, useRef, useState } from 'react';
import { pushEvent } from '@/lib/analytics';

const FOLDERS = [
  {
    tab: '01 · PROFILE',
    kicker: 'AI Transformation · MarTech · Digital Growth',
    title: 'Shikhar Singh',
    bullets: [
      '35+ person web team · 500K–1M monthly visits & 1,600+ domains',
      '9 CTO-sponsored production AI systems (4,800+ hrs/yr saved)',
      '14+ yrs BFSI & MarTech · Mumbai, India',
    ],
  },
  {
    tab: '02 · AI SYSTEMS',
    kicker: 'CTO-Sponsored Production AI',
    title: '9 Live AI Systems',
    bullets: [
      'Vertex AI / Gemini task agent used daily by 100+ team members',
      'Purchase request AI cutting 30–45 min drafts down to 1 min',
      'Audit-ready governance with RBAC, SSO & automated HR filing',
    ],
  },
  {
    tab: '03 · IMPACT',
    kicker: 'Scale & P&L Across Tier-1 BFSI',
    title: 'Jio · HDFC · ICICI',
    bullets: [
      'INR 250M+ (~AED 11.2M) yearly platform & marketing budgets',
      'Scaled digital savings 0 → 15,000 accounts/mo (INR 6B / ~AED 240M)',
      'Automated event-triggered journeys reaching 40M+ customers/mo',
    ],
  },
];

export function DossierCard() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hoveredOnce = useRef(false);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  // Auto-focus starting folder when arriving from AI or Impact UTM campaign
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const hint = `${params.get('utm_campaign') || ''} ${params.get('focus') || ''}`.toLowerCase();
    if (hint.includes('ai') && !hint.includes('martech')) {
      setActive(1);
    } else if (hint.includes('impact')) {
      setActive(2);
    }
  }, []);

  // Auto-advance one folder forward every 4s (pauses on hover)
  useEffect(() => {
    if (paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => {
      setActive((i) => (i + 1) % FOLDERS.length);
    }, 4000);
    return () => clearInterval(id);
  }, [paused]);

  // 3D wireframe icosahedron behind folder deck
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const size = 640;
    const cx = size / 2;
    const cy = size / 2;
    const radius = 235;

    const t = (1 + Math.sqrt(5)) / 2;
    const verts = [
      [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
      [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
      [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
    ].map(([x, y, z]) => {
      const len = Math.hypot(x, y, z);
      return [x / len, y / len, z / len];
    });

    const edges: Array<[number, number]> = [];
    for (let i = 0; i < verts.length; i++) {
      for (let j = i + 1; j < verts.length; j++) {
        const d = Math.hypot(verts[i][0] - verts[j][0], verts[i][1] - verts[j][1], verts[i][2] - verts[j][2]);
        if (d < 1.15) edges.push([i, j]);
      }
    }

    let angleY = 0.2;
    const angleX = 0.25;
    let parallaxX = 0;
    let parallaxY = 0;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      parallaxX = (e.clientX / window.innerWidth - 0.5) * 0.28;
      parallaxY = (e.clientY / window.innerHeight - 0.5) * 0.28;
    };
    window.addEventListener('mousemove', onMove, { passive: true });

    const draw = () => {
      ctx.clearRect(0, 0, size, size);
      if (!reduceMotion) angleY += 0.0045;
      const ay = angleY + parallaxX;
      const ax = angleX + parallaxY;
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);
      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);

      const projected = verts.map(([x, y, z]) => {
        const x1 = x * cosY - z * sinY;
        const z1 = x * sinY + z * cosY;
        const y2 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX;
        const scale = 3.2 / (3.2 - z2);
        return { x: cx + x1 * radius * scale, y: cy + y2 * radius * scale, z: z2 };
      });

      ctx.beginPath();
      ctx.ellipse(cx, cy, radius * 1.18, radius * 0.42, -0.32, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.28)';
      ctx.lineWidth = 1.25;
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(cx, cy, radius * 1.08, radius * 0.36, 0.42, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
      ctx.lineWidth = 1;
      ctx.stroke();

      edges.forEach(([i, j], idx) => {
        const a = projected[i];
        const b = projected[j];
        const depth = ((a.z + b.z) / 2 + 1) * 0.5;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle =
          idx % 3 === 0
            ? `rgba(255, 255, 255, ${0.14 + depth * 0.22})`
            : `rgba(245, 158, 11, ${0.22 + depth * 0.42})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      });

      projected.forEach((p) => {
        const alpha = Math.max(0.35, Math.min(0.95, (p.z + 1) * 0.5));
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(251, 146, 60, ${alpha})`;
        ctx.fill();
      });

      if (!reduceMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const total = FOLDERS.length;

  return (
    <div
      className="relative isolate flex w-full max-w-[400px] items-center justify-center pt-10"
      onMouseEnter={() => {
        setPaused(true);
        if (!hoveredOnce.current) {
          hoveredOnce.current = true;
          pushEvent({ event: 'dossier_interact', action: 'hover' });
        }
      }}
      onMouseLeave={() => setPaused(false)}
    >
      {/* 3D wireframe canvas strictly behind */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center">
        <canvas
          ref={canvasRef}
          width={640}
          height={640}
          className="aspect-square h-[620px] w-[620px] shrink-0 max-h-[96vw] max-w-[96vw]"
        />
      </div>

      {/* 3-Folder Forward-Stacking Deck */}
      <div className="relative z-10 h-[335px] w-full">
        {FOLDERS.map((folder, idx) => {
          const offset = (idx - active + total) % total; // 0 = front, 1 = middle, 2 = back
          const isFront = offset === 0;

          const stackTransform =
            offset === 0
              ? 'translate3d(0, 0, 0) scale(1)'
              : offset === 1
                ? 'translate3d(0, -18px, 0) scale(0.955)'
                : 'translate3d(0, -34px, 0) scale(0.91)';

          const zClass = offset === 0 ? 'z-30' : offset === 1 ? 'z-20' : 'z-10';
          const opacityClass = offset === 0 ? 'opacity-100' : offset === 1 ? 'opacity-80' : 'opacity-55';

          // Staggered tab position left -> center -> right (1 -> 2 -> 3)
          const tabPosition =
            idx === 0 ? 'left-4' : idx === 1 ? 'left-1/2 -translate-x-1/2' : 'right-4';

          return (
            <div
              key={folder.tab}
              onClick={() => {
                if (!isFront) {
                  setActive(idx);
                  pushEvent({ event: 'dossier_interact', action: 'folder_click', destination: folder.tab });
                }
              }}
              style={{ transform: stackTransform }}
              className={`absolute inset-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${zClass} ${opacityClass} ${
                !isFront ? 'cursor-pointer' : ''
              }`}
            >
              {/* Physical Folder Top Tab (no overlap, aligned cleanly to top edge) */}
              <div
                className={`absolute -top-[25px] ${tabPosition} inline-flex h-[26px] items-center gap-1.5 rounded-t-xl border border-b-0 border-white/20 bg-[#1a1b23]/80 px-3.5 backdrop-blur-md`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${isFront ? 'bg-amberAccent' : 'bg-zinc-500'}`} />
                <span className={`font-mono text-[9.5px] uppercase tracking-[0.15em] ${isFront ? 'text-amberAccent' : 'text-zinc-400'}`}>
                  {folder.tab}
                </span>
              </div>

              {/* Matte Smoked-Glass Folder Body */}
              <div className="dossier-card flex h-full w-full flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="font-mono text-[10.5px] text-amberAccent/90">{folder.kicker}</div>
                  <div className="mt-1.5 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    {folder.title}
                  </div>
                  <ul className="mt-4 list-none space-y-2 p-0 text-xs leading-relaxed text-zinc-300">
                    {folder.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <span className="mt-0.5 text-amberAccent">▸</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <a
                    href="#work"
                    onClick={(e) => {
                      e.stopPropagation();
                      pushEvent({ event: 'dossier_interact', action: 'cta' });
                      pushEvent({ event: 'cta_click', target: 'explore_selected_work', location: 'dossier_card' });
                    }}
                    className="inline-flex flex-1 items-center justify-between rounded-xl bg-gradient-to-r from-amberAccent to-amberDeep px-4 py-2.5 text-xs font-semibold text-obsidian shadow-lg shadow-amberDeep/20 transition-opacity hover:opacity-95"
                  >
                    <span>Explore Selected Work</span>
                    <span>→</span>
                  </a>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      const nextIdx = (active + 1) % total;
                      setActive(nextIdx);
                      pushEvent({
                        event: 'dossier_interact',
                        action: 'folder_click',
                        destination: FOLDERS[nextIdx].tab,
                      });
                    }}
                    aria-label="Next dossier folder"
                    className="glass-surface inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/15 font-mono text-xs text-zinc-300 transition-colors hover:border-amberAccent/60 hover:text-amberAccent"
                  >
                    ↻
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
