import type { ArchEdge, ArchNode } from '@/data/types';

/** Greedy word wrap for SVG text. */
function wrap(text: string, max: number): string[] {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(' ')) {
    const next = line ? `${line} ${word}` : word;
    if (next.length > max && line) { lines.push(line); line = word; } else { line = next; }
  }
  if (line) lines.push(line);
  return lines;
}

interface Laid { node: ArchNode; x: number; y: number; w: number; h: number; title: string[]; note: string[] }

function layout(nodes: ArchNode[], dir: 'row' | 'col') {
  const W = dir === 'row' ? 1120 : 340;
  const gap = dir === 'row' ? 48 : 52;
  const w = dir === 'row' ? (W - gap * (nodes.length - 1)) / nodes.length : W;
  const pad = 16;
  const titleMax = Math.floor((w - pad * 2) / 9.2);
  const noteMax = Math.floor((w - pad * 2) / 6.6);
  const prepared = nodes.map((node) => ({ node, title: wrap(node.title, titleMax), note: wrap(node.note, noteMax) }));
  const heightOf = (p: { title: string[]; note: string[] }) => 30 + 16 + p.title.length * 22 + 8 + p.note.length * 19 + 22;
  const uniform = Math.max(...prepared.map(heightOf));
  const laid: Laid[] = prepared.map((p, i) => ({
    ...p,
    w,
    h: dir === 'row' ? uniform : heightOf(p),
    x: dir === 'row' ? i * (w + gap) : 0,
    y: 0,
  }));
  if (dir === 'col') {
    let y = 0;
    for (const l of laid) { l.y = y; y += l.h + gap; }
  }
  const height = dir === 'row' ? uniform : laid[laid.length - 1].y + laid[laid.length - 1].h;
  return { laid, W, H: height };
}

function Diagram({ nodes, edges, dir, label }: { nodes: ArchNode[]; edges: ArchEdge[]; dir: 'row' | 'col'; label: string }) {
  const { laid, W, H } = layout(nodes, dir);
  const byId = new Map(laid.map((l) => [l.node.id, l]));
  return (
    <svg viewBox={`-2 -2 ${W + 4} ${H + 4}`} className="h-auto w-full" role="img" aria-label={label}>
      {edges.map((e) => {
        const a = byId.get(e.from);
        const b = byId.get(e.to);
        if (!a || !b) return null;
        if (dir === 'row') {
          const y = a.y + a.h / 2, x1 = a.x + a.w + 6, x2 = b.x - 6;
          return (
            <g key={e.from + e.to}>
              <path className="svg-edge dashed" d={`M${x1} ${y}H${x2 - 6}`} />
              <path className="svg-edge" d={`M${x2 - 8} ${y - 6}L${x2} ${y}L${x2 - 8} ${y + 6}`} />
            </g>
          );
        }
        const x = a.x + a.w / 2, y1 = a.y + a.h + 6, y2 = b.y - 6;
        return (
          <g key={e.from + e.to}>
            <path className="svg-edge dashed" d={`M${x} ${y1}V${y2 - 6}`} />
            <path className="svg-edge" d={`M${x - 6} ${y2 - 8}L${x} ${y2}L${x + 6} ${y2 - 8}`} />
          </g>
        );
      })}
      {laid.map((l) => (
        <g key={l.node.id}>
          <rect className="svg-node" x={l.x} y={l.y} width={l.w} height={l.h} rx={24} />
          <text className="svg-kind" x={l.x + 16} y={l.y + 30}>{l.node.kind}</text>
          <text className="svg-title" x={l.x + 16} y={l.y + 30 + 16 + 14}>
            {l.title.map((t, i) => <tspan key={i} x={l.x + 16} dy={i === 0 ? 0 : 22}>{t}</tspan>)}
          </text>
          <text className="svg-note" x={l.x + 16} y={l.y + 30 + 16 + l.title.length * 22 + 8 + 12}>
            {l.note.map((t, i) => <tspan key={i} x={l.x + 16} dy={i === 0 ? 0 : 19}>{t}</tspan>)}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** Box-and-arrow diagram drawn in SVG from nodes and edges. Horizontal on desktop, vertical on mobile. */
export function ArchitectureDiagram({ nodes, edges }: { nodes: ArchNode[]; edges: ArchEdge[] }) {
  const label = `Architecture: ${nodes.map((n) => n.title).join(', then ')}`;
  return (
    <div className="rv">
      <div className="hidden md:block"><Diagram nodes={nodes} edges={edges} dir="row" label={label} /></div>
      <div className="mx-auto max-w-[360px] md:hidden"><Diagram nodes={nodes} edges={edges} dir="col" label={label} /></div>
    </div>
  );
}
