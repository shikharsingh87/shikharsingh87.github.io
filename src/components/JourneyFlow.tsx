import type { CSSProperties } from 'react';
import type { JourneyStep } from '@/data/types';
import { Icon } from './Icon';

/** Horizontal step flow on desktop, vertical on mobile. Takes the project's journey array. */
export function JourneyFlow({ steps }: { steps: JourneyStep[] }) {
  return (
    <ol className="jr m-0 list-none p-0" style={{ '--n': steps.length } as CSSProperties}>
      <li className="jr-line" aria-hidden="true" />
      {steps.map((s, i) => (
        <li key={s.label} className="lift rv relative flex flex-col gap-3 rounded-3xl border border-line bg-solid px-4 pb-[22px] pt-[18px] shadow-soft">
          <div className="flex items-center justify-between">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-[13px] bg-accent text-onAccent">
              <Icon name={s.icon} />
            </span>
            <span className="text-[13px] font-bold text-muted">{i + 1}</span>
          </div>
          <div className="text-base font-bold leading-[1.3] tracking-[-0.01em]">{s.label}</div>
          <div className="text-[13.5px] leading-[1.5] text-muted">{s.detail}</div>
        </li>
      ))}
    </ol>
  );
}
