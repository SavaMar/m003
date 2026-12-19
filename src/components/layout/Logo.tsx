"use client";

import Link from "next/link";
import { useHomeClick } from "@/lib/home-link";
export default function Logo({ size = "text-xl", suffix = true }: { size?: string; suffix?: boolean }) {
  const onClick = useHomeClick();
  return (
    <Link href="/" onClick={onClick} className={`whitespace-nowrap font-mono font-extrabold tracking-tighter ${size}`} aria-label="m_003 studio home">
      m<span className="text-accent">_</span>003
      {suffix && <span className="ml-2 text-[0.55em] font-medium uppercase tracking-[0.2em] opacity-60">studio</span>}
      <span className="caret ml-1 inline-block h-[0.85em] w-[0.45em] translate-y-[0.1em] bg-accent" />
    </Link>
  );
}
