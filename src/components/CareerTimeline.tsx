'use client';

import { useEffect, useRef, useState } from 'react';
import type { CareerItem } from '@/content/site';

const LANES = [
  { id: 'work', label: 'Work', colour: 'bg-ice-4 text-[#00101f]' },
  { id: 'study', label: 'Study', colour: 'bg-ice-2 text-ink' },
  { id: 'team', label: 'Team', colour: 'bg-ice-1 text-ink' },
] as const;

// Share of the axis below which a bar is under about 60px, so its label is centred and tighter.
const NARROW_SHARE = 0.06;
// A year label any further right than this would spill past the end of the axis.
const LAST_LABEL_PERCENT = 96;

type CareerTimelineProps = {
  items: CareerItem[];
  /** The current date as a fractional year, computed on the server. */
  now: number;
};

export default function CareerTimeline({ items, now }: CareerTimelineProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const sorted = [...items].sort((a, b) => a.start - b.start);
  const work = sorted.filter(item => item.lane === 'work');
  const current = work.findLast(item => item.end === null) ?? work.at(-1) ?? sorted[0];
  const [selectedId, setSelectedId] = useState(current.id);
  const selected = sorted.find(item => item.id === selectedId) ?? current;

  const from = sorted[0].start;
  const to = Math.max(now, ...sorted.map(item => item.end ?? item.start));
  const toPercent = (years: number) => (years / (to - from)) * 100;
  const firstYear = Math.ceil(from);
  const years = Array.from({ length: Math.floor(to) - firstYear + 1 }, (_, i) => firstYear + i);

  // Small screens open at the present.
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (scroller) scroller.scrollLeft = scroller.scrollWidth;
  }, []);

  return (
    <>
      <div
        ref={scrollerRef}
        role="group"
        aria-label="Career timeline"
        tabIndex={0}
        className="-mx-1.5 mt-[clamp(36px,4vw,56px)] overflow-x-auto"
      >
        <div className="min-w-[1012px] p-1.5">
          <div aria-hidden="true" className="relative h-6 text-[15px] tabular-nums text-muted">
            {years
              .filter(year => toPercent(year - from) <= LAST_LABEL_PERCENT)
              .map(year => (
                <span
                  key={year}
                  className="absolute"
                  style={{ left: `${toPercent(year - from)}%` }}
                >
                  {year}
                </span>
              ))}
          </div>
          {LANES.map(lane => (
            <div
              key={lane.id}
              role="group"
              aria-label={lane.label}
              className="relative mt-2.5 h-12 rounded-lg bg-[#0f0f11]"
            >
              {sorted
                .filter(item => item.lane === lane.id)
                .map(item => {
                  const left = toPercent(item.start - from);
                  const width = toPercent(Math.max(item.end ?? now, item.start) - item.start);
                  const isNarrow = width < NARROW_SHARE * 100;
                  const isSelected = item.id === selected.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      aria-pressed={isSelected}
                      aria-label={`${item.short}: ${item.title}, ${item.dates}`}
                      className={`absolute top-0.5 h-11 min-w-11 overflow-hidden whitespace-nowrap rounded-md font-medium ${lane.colour} ${
                        isNarrow ? 'text-center text-sm' : 'pl-3 text-left text-[15px]'
                      } ${isSelected ? 'z-[1] shadow-[0_0_0_2px_#000,0_0_0_4px_#fff]' : ''}`}
                      // A role that has only just started still gets a full-size button.
                      style={{
                        left: `min(${left}%, calc(100% - 44px))`,
                        width: `calc(${width}% - 3px)`,
                      }}
                    >
                      {item.short}
                    </button>
                  );
                })}
            </div>
          ))}
        </div>
      </div>
      <div aria-live="polite" className="split min-h-[108px] gap-y-2 pt-7">
        <div>
          <h3 className="h3">{selected.title}</h3>
          <p className="pt-1 text-base leading-[1.55] text-muted">
            {selected.org}, {selected.dates}
          </p>
        </div>
        <p className="prose-body">{selected.summary}</p>
      </div>
    </>
  );
}
