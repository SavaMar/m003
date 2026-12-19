"use client";

import { useEffect, useRef, useState } from "react";

const fmtCHF = { format: (n: number) => "CHF " + new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(n) };
const fmtH = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });

export default function Calculator() {
  const [v, setV] = useState({ people: 5, hours: 3, rate: 50 });
  const hours = Math.max(0, v.people) * Math.max(0, v.hours) * 46;
  const cost = hours * Math.max(0, v.rate);

  // tween the big number
  const [shown, setShown] = useState(cost);
  const from = useRef(cost);
  useEffect(() => {
    const start = performance.now(), a = from.current, b = cost;
    let raf = 0;
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / 450);
      const e = 1 - (1 - p) ** 3;
      const cur = a + (b - a) * e;
      setShown(cur); from.current = cur;
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [cost]);

  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setV({ ...v, [k]: Math.max(0, Number(e.target.value) || 0) });

  return (
    <form id="calculator" onSubmit={(e) => e.preventDefault()} className="rounded-md border border-ink/20 bg-bg p-6 shadow-[8px_8px_0_0_var(--accent)] md:p-8">
      <span className="eyebrow text-ink/60">[ cost estimate ]</span>
      {[
        ["people", "How many people in your team do repetitive office tasks? (for example copying data, writing reports, answering the same questions)", 1],
        ["hours", "How many hours per week does each person spend on these tasks?", 0.5],
        ["rate", "What does one hour of their work cost you, in CHF? (salary and other costs)", 1],
      ].map(([k, label, step]) => (
        <label key={k as string} className="mt-4 block font-mono text-xs">
          {label}
          <input
            type="number" min={0} step={step as number}
            value={v[k as keyof typeof v]}
            onChange={set(k as keyof typeof v)}
            className="field mt-1.5"
          />
        </label>
      ))}
      <output aria-live="polite" className="mt-6 block font-head text-5xl font-extrabold tracking-tighter text-accent md:text-6xl">
        {fmtCHF.format(Math.round(shown))}
      </output>
      <p className="font-mono text-xs text-ink/70">{fmtH.format(hours)} hours lost every year</p>
      <p className="mt-4 font-mono text-[11px] leading-relaxed text-ink/55">
        Based on 46 working weeks. This is an example number, not a promise of savings. It does not include the cost of building and running a solution.
      </p>
    </form>
  );
}
