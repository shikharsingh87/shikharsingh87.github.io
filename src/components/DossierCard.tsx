'use client';

import { useEffect, useRef } from 'react';
import { pushEvent } from '@/lib/analytics';
import { SITE } from '@/lib/site';

export function DossierCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hoveredOnce = useRef(false);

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

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!hoveredOnce.current) {
      hoveredOnce.current = true;
      pushEvent({ event: 'dossier_interact', action: 'hover' });
    }
    const card = cardRef.current;
    if (!card) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
  }

  function handleMouseLeave() {
    if (cardRef.current) {
      cardRef.current.style.transform = 'rotateY(0deg) rotateX(0deg)';
    }
  }

  return (
    <div className="relative isolate flex w-full max-w-[380px] items-center justify-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center"
      >
        <canvas
          ref={canvasRef}
          width={640}
          height={640}
          className="aspect-square h-[620px] w-[620px] shrink-0 max-h-[96vw] max-w-[96vw]"
        />
      </div>

      <div className="relative z-10 w-full">
        <div className="dossier-back-tab">
          <span className="font-mono text-[10px] uppercase leading-none tracking-[0.18em] text-zinc-200">
            DOSSIER · 2026
          </span>
        </div>

        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="dossier-card relative z-10 flex min-h-[310px] w-full flex-col justify-between p-7 sm:p-8"
        >

        <div className="dossier-layer-1">
          <div className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">{SITE.fullName}</div>
          <div className="mt-1 text-sm font-medium text-amberAccent">{SITE.role}</div>
          <ul className="mt-5 list-none space-y-2 p-0 text-xs leading-relaxed text-zinc-300">
            <li className="flex items-start gap-2">
              <span className="mt-0.5 text-amberAccent">▸</span>
              <span>35+ person web team · 500K–1M monthly visits &amp; 1,600+ domains</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-0.5 text-amberAccent">▸</span>
              <span>9 CTO-sponsored production AI systems (4,800+ hrs/yr saved)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-0.5 text-amberAccent">▸</span>
              <span>14+ yrs BFSI &amp; MarTech · Mumbai (Open to Dubai / Abu Dhabi)</span>
            </li>
          </ul>
        </div>

        <div className="dossier-layer-2 mt-7 border-t border-white/10 pt-5">
          <a
            href="#work"
            onClick={() => {
              pushEvent({ event: 'dossier_interact', action: 'cta' });
              pushEvent({ event: 'cta_click', target: 'explore_selected_work', location: 'dossier_card' });
            }}
            className="inline-flex w-full items-center justify-between rounded-xl bg-gradient-to-r from-amberAccent to-amberDeep px-4 py-2.5 text-xs font-semibold text-obsidian shadow-lg shadow-amberDeep/20 transition-opacity hover:opacity-95"
          >
            <span>Explore Selected Work</span>
            <span>→</span>
          </a>
        </div>
        </div>
      </div>
    </div>
  );
}
