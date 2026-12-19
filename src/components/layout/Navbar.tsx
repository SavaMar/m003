"use client";

import { useEffect, useRef, useState } from "react";
import { mainNav as links, solutionsNav as solutions } from "@/content/site";
import Link from "next/link";
import Logo from "./Logo";

const GLYPHS = "/|\\*#:·+<>_";

/* hover → letters scramble, then resolve left→right */
function Scramble({ text }: { text: string }) {
  const [out, setOut] = useState(text);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const run = () => {
    if (timer.current) clearInterval(timer.current);
    let i = 0;
    timer.current = setInterval(() => {
      i += 0.5;
      setOut(
        text.split("").map((c, k) => (c === " " || k < i ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])).join(""),
      );
      if (i >= text.length) { clearInterval(timer.current!); setOut(text); }
    }, 28);
  };
  useEffect(() => () => { if (timer.current) clearInterval(timer.current); }, []);
  return <span onMouseEnter={run} onFocus={run}>{out}</span>;
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const on = () => {
      const y = scrollY;
      setScrolled(y > 12);
      const max = document.documentElement.scrollHeight - innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);

  const linkCls =
    "relative py-1 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-500 after:ease-in-out hover:after:scale-x-100 focus-visible:after:scale-x-100";

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled ? "border-b border-ink/10 bg-bg/80 backdrop-blur-md" : "border-b border-transparent bg-bg"
      }`}
    >
      <nav className={`mx-auto flex max-w-7xl items-center justify-between px-5 font-mono text-[13px] transition-all duration-300 ${scrolled ? "py-2.5" : "py-4"}`}>
        <Logo />

        <ul className="hidden items-center gap-8 lg:flex">
          <li className="group relative">
            <Link href="/#solutions" className={`${linkCls} inline-flex items-center gap-1`}>
              <Scramble text="Solutions" />
              <span className="text-[10px] transition-transform duration-300 group-hover:rotate-180">⌄</span>
            </Link>
            <div className="invisible absolute left-1/2 top-full w-60 -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition-all duration-500 ease-in-out group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
              <ul className="rounded-md border border-ink/15 bg-bg p-1.5 shadow-xl">
                {solutions.map(([l, h], i) => (
                  <li key={l}>
                    <a href={h} className="flex items-center justify-between rounded px-3 py-2 hover:bg-accent hover:text-on-accent">
                      <span><span className="mr-2 opacity-50">0{i + 1}</span>{l}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </li>
          {links.map(([l, h]) => (
            <li key={h}>
              <a href={h} className={linkCls}><Scramble text={l} /></a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <span className="hidden sm:inline-flex"><Link href="/work" className="btn btn-ghost !py-2">Work done</Link></span>
          <Link href="/#contact" className="btn btn-accent !py-2">Book a call</Link>
          <button
            className="ml-1 flex h-9 w-9 flex-col items-center justify-center gap-1.5 lg:hidden"
            aria-label="Menu"
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            <span className={`h-0.5 w-5 bg-ink transition-transform ${menu ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`h-0.5 w-5 bg-ink transition-opacity ${menu ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-5 bg-ink transition-transform ${menu ? "-translate-y-2 -rotate-45" : ""}`} />
          </button>
        </div>
      </nav>

      {menu && (
        <ul className="border-t border-ink/10 bg-bg px-5 py-3 font-mono text-sm lg:hidden">
          {[["Solutions", "/#solutions"] as const, ...links, ["About AI", "/#ai"] as const].map(([l, h]) => (
            <li key={h + l}>
              <a href={h} onClick={() => setMenu(false)} className="block border-b border-ink/10 py-3">{l}</a>
            </li>
          ))}
        </ul>
      )}
      <div ref={bar} className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-accent" />
    </header>
  );
}
