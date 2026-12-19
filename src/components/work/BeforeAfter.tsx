"use client";

import Image from "next/image";
import { useState } from "react";
import Slot from "./Slot";

/** Drag-to-compare website screenshots. Without images it shows two labelled empty browser frames. */
export default function BeforeAfter({ before, after }: { before?: string; after?: string }) {
  const [pos, setPos] = useState(50);

  if (!before || !after)
    return (
      <div className="grid gap-4 md:grid-cols-2">
        {([["Before", before], ["After", after]] as const).map(([l, src]) => (
          <div key={l}>
            <p className="mb-2 font-mono text-xs uppercase tracking-widest text-accent">{l}</p>
            <div className="rounded-md border border-ink/25 bg-bg">
              <div className="flex gap-1.5 border-b border-ink/15 px-3 py-2"><i className="h-2 w-2 rounded-full bg-ink/25" /><i className="h-2 w-2 rounded-full bg-ink/25" /><i className="h-2 w-2 rounded-full bg-ink/25" /></div>
              <Slot src={src} alt={`${l} screenshot`} label={`${l.toLowerCase()} screenshot`} className="aspect-[4/3] !rounded-none !border-0" />
            </div>
          </div>
        ))}
      </div>
    );

  return (
    <div className="relative aspect-[16/10] select-none overflow-hidden rounded-md border border-ink/25">
      <Image src={after} alt="After" fill sizes="100vw" className="object-cover object-top" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={before} alt="Before" fill sizes="100vw" className="object-cover object-top" />
      </div>
      <span className="absolute left-3 top-3 rounded bg-ink px-2 py-1 font-mono text-[11px] text-bg">Before</span>
      <span className="absolute right-3 top-3 rounded bg-accent px-2 py-1 font-mono text-[11px] text-on-accent">After</span>
      <div className="absolute inset-y-0 w-0.5 bg-accent" style={{ left: `${pos}%` }} />
      <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(+e.target.value)} aria-label="Compare before and after" className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" />
    </div>
  );
}
