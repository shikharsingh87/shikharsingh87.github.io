import type { Status } from '@/data/types';

const BASE = 'inline-flex items-center gap-[7px] whitespace-nowrap rounded-full px-3 py-[5px] text-[12.5px] font-semibold';

/** Live = filled with a pulsing dot, Built = outlined, Designed = dashed. Differs by style, not just colour. */
export function StatusBadge({ status }: { status: Status }) {
  if (status === 'Live') {
    return (
      <span className={`${BASE} bg-accent text-onAccent`}>
        <span className="dot h-[7px] w-[7px] rounded-full bg-onAccent" aria-hidden="true" />
        {status}
      </span>
    );
  }
  if (status === 'Built') return <span className={`${BASE} border-[1.5px] border-solid border-accent text-ink`}>{status}</span>;
  return <span className={`${BASE} border-[1.5px] border-dashed border-muted text-muted`}>{status}</span>;
}
