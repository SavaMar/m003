"use client";

import { useEffect, useRef } from "react";

/* A small pixel robot with antennas that walks along the top edge of the form card.
   It walks one way, stops and looks around, turns, and walks back. The sprite faces right
   and is mirrored when walking left, so it always looks where it is going.
   `hop` (changes on each step) makes it jump; `party` makes it cheer with confetti. */

// 16×14 sprite facing right (feet on the last row, so it stands on the card edge). k = ink, a = accent, w = eye white, p = pupil
const HEAD = [
  "....kkkkkkkk....",
  "...kkkkkkkkkk...",
  ".kkkkkkwwkkwwkk.",
  ".kkkkkkwpkkwpkk.",
  "..kkkkkkkkkkkk..",
  "..kkkkkkkkaakk..",
  "...kkkkkkkkkk...",
  ".....aaaaaa.....",
  "...aaaaaaaaaa...",
  "..kaaaaaaaaaak..",
  "...aaaaaaaaaa...",
  "....aaaaaaaa....",
];
const LEGS = {
  s: [".....kk..kk.....", ".....kk..kk....."],
  a: ["....kk....kk....", "...kk......kk..."],
  b: ["......kk.kk.....", ".....kk..kk....."],
};
const COLOR: Record<string, string> = { k: "var(--ink)", a: "var(--accent)", w: "#fff", p: "var(--ink)" };
const PX = 3, W = 16 * PX, MARGIN = 14, SPEED = 46; // px per second

function pixels(rows: string[], y0: number, keep: (c: string) => boolean) {
  return rows.flatMap((row, y) =>
    [...row].map((c, x) => (c !== "." && keep(c) ? <rect key={`${x}-${y}`} x={x} y={y + y0} width="1" height="1" fill={COLOR[c]} /> : null)),
  );
}

function Sprite({ party }: { party: boolean }) {
  return (
    <svg width={W} height={14 * PX} viewBox="0 0 16 14" shapeRendering="crispEdges" className="block overflow-visible">
      <g className="walker-face">
        <g className="walker-top">
          {/* antennas */}
          <g className="antenna-l"><rect x="5" y="-2" width="1" height="2" fill="var(--ink)" /><rect x="4" y="-3" width="2" height="1" fill="var(--accent)" /></g>
          <g className="antenna-r"><rect x="10" y="-2" width="1" height="2" fill="var(--ink)" /><rect x="10" y="-3" width="2" height="1" fill="var(--accent)" /></g>
          {pixels(HEAD, 0, (c) => c !== "w" && c !== "p")}
          <g className="walker-eyes">{pixels(HEAD, 0, (c) => c === "w" || c === "p")}</g>
          {party && <><rect x="1" y="6" width="1" height="3" fill="var(--ink)" /><rect x="14" y="6" width="1" height="3" fill="var(--ink)" /></>}
        </g>
        <g className="legs legs-s">{pixels(LEGS.s, 12, () => true)}</g>
        <g className="legs legs-a">{pixels(LEGS.a, 12, () => true)}</g>
        <g className="legs legs-b">{pixels(LEGS.b, 12, () => true)}</g>
      </g>
    </svg>
  );
}

export default function PixelWalker({ hop, party }: { hop: number; party: boolean }) {
  const lane = useRef<HTMLDivElement>(null);
  const bot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = bot.current!, wrap = lane.current!;
    const max = () => Math.max(MARGIN, wrap.clientWidth - W - MARGIN);
    const place = (x: number) => (el.style.transform = `translateX(${x}px)`);

    if (party) { el.dataset.f = "s"; el.dataset.dir = "1"; place(max() / 2 + MARGIN / 2); return; }
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { el.dataset.f = "s"; place(MARGIN); return; }

    let x = MARGIN, dir = 1, walking = false, until = performance.now() + 900, last = performance.now(), lastStep = 0, frame = "a";
    el.dataset.f = "s"; el.dataset.dir = "1"; place(x);

    let raf = 0, turn = 0;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000); last = now;

      if (!walking) {
        if (now < until) return;
        walking = true; lastStep = now;
      }

      x += dir * SPEED * dt;
      const end = dir > 0 ? max() : MARGIN;
      if ((dir > 0 && x >= end) || (dir < 0 && x <= end)) {
        // arrive, stand still and look around, then turn and go back
        x = end; place(x); walking = false; el.dataset.f = "s";
        until = now + 1400 + Math.random() * 1200;
        turn = window.setTimeout(() => { dir = -dir; el.dataset.dir = String(dir); }, 900 + Math.random() * 300);
        return;
      }
      if (now - lastStep > 170) { frame = frame === "a" ? "b" : "a"; el.dataset.f = frame; lastStep = now; }
      place(x);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); clearTimeout(turn); };
  }, [party]);

  return (
    // sits exactly on the card's top edge: the lane ends where the card begins
    <div ref={lane} className="pointer-events-none absolute inset-x-0 top-0 h-14" aria-hidden>
      <div ref={bot} className="walker">
        <div key={hop} className={party ? "walker-jump" : hop > 0 ? "walker-hop" : ""}>
          <Sprite party={party} />
        </div>
      </div>
      {party && (
        <div className="absolute inset-x-0 top-0">
          {Array.from({ length: 28 }, (_, i) => (
            <span
              key={i}
              className="confetti"
              style={{
                left: `${(i * 37) % 100}%`,
                background: i % 3 === 0 ? "var(--accent)" : i % 3 === 1 ? "var(--ink)" : "#fff",
                animationDelay: `${(i % 7) * 120}ms`,
                animationDuration: `${1400 + (i % 5) * 260}ms`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
