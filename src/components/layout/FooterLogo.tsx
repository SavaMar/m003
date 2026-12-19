"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useReducedMotion } from "@/lib/hooks";
import { useHomeClick } from "@/lib/home-link";

const WORD = "studio";

/* "m_003" + a caret that now and then types "studio", holds, deletes it,
   rests, and does it all again every 15 seconds. */
export default function FooterLogo() {
  const [n, setN] = useState(0);
  const reduced = useReducedMotion();
  const onClick = useHomeClick();

  useEffect(() => {
    if (reduced) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const cycle = () => {
      let t = 900;
      for (let i = 1; i <= WORD.length; i++) { const k = i; timers.push(setTimeout(() => setN(k), (t += 130))); }
      t += 3500; // hold
      for (let i = WORD.length - 1; i >= 0; i--) { const k = i; timers.push(setTimeout(() => setN(k), (t += 80))); }
      timers.push(setTimeout(cycle, 15000)); // next round, 15s after this one began
    };
    cycle();
    return () => timers.forEach(clearTimeout);
  }, [reduced]);

  return (
    <Link href="/" onClick={onClick} aria-label="m_003 studio home" className="inline-block whitespace-nowrap font-mono text-5xl font-extrabold tracking-tighter sm:text-6xl">
      m<span className="text-accent">_</span>003
      <span className="ml-[0.35em] inline-block text-[#ece8df]/55" aria-hidden>{reduced ? WORD : WORD.slice(0, n)}</span>
      <span className="caret ml-1 inline-block h-[0.8em] w-[0.5em] translate-y-[0.08em] bg-accent" />
    </Link>
  );
}
