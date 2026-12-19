"use client";

import { useState } from "react";
import type { Scenario } from "@/content/work";
import { num } from "@/lib/format";

const chf = (n: number) => num(n);

/** Final tally: tick the scenarios that sound like your business. Numbers are fixed examples. */
export default function ScenarioCalc({ items }: { items: readonly Scenario[] }) {
  const [on, setOn] = useState<Record<string, boolean>>(() => Object.fromEntries(items.map((s) => [s.n, true])));
  const win = (s: Scenario) => (s.hoursBefore - s.hoursAfter) * s.rate;
  const picked = items.filter((s) => on[s.n]);
  const month = picked.reduce((a, s) => a + win(s), 0);
  const hours = picked.reduce((a, s) => a + s.hoursBefore - s.hoursAfter, 0);

  return (
    <div className="rounded-md border border-accent/50 bg-black/40 p-6 md:p-8">
      <p className="font-mono text-[11px] uppercase tracking-widest text-accent">add it up</p>
      <p className="mt-2 max-w-2xl text-[#ece8df]/80">Tick the ones that sound like your business.</p>
      <ul className="mt-6 divide-y divide-white/15 border-y border-white/15">
        {items.map((s) => (
          <li key={s.n}>
            <label className="flex cursor-pointer items-center gap-4 py-4">
              <input type="checkbox" checked={!!on[s.n]} onChange={(e) => setOn({ ...on, [s.n]: e.target.checked })} className="h-5 w-5 shrink-0 accent-[var(--accent)]" />
              <span className="min-w-0 flex-1">
                <span className="block font-bold">{s.label}</span>
                <span className="block font-mono text-[11px] text-[#ece8df]/50">{s.hoursBefore} h → {s.hoursAfter} h a month · CHF {s.rate} per hour</span>
              </span>
              <span className="shrink-0 font-mono text-sm text-[#ece8df]/80">CHF {chf(win(s))}</span>
            </label>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap items-end justify-between gap-4" aria-live="polite">
        <div>
          <p className="h-display text-[clamp(2.4rem,6vw,4.5rem)] text-grad">CHF {chf(month * 12)}</p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-[#ece8df]/55">per year · CHF {chf(month)} per month · {num(hours, 1)} hours back every month</p>
        </div>
        <a href="/#contact" className="btn btn-accent">Which of these is you?</a>
      </div>
      <p className="mt-4 font-mono text-[10px] text-[#ece8df]/45">Example numbers, not client results. (Hours now − hours with automation) × hourly cost. Your own numbers go into the first conversation.</p>
    </div>
  );
}
