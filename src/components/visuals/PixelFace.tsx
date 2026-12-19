"use client";

import { useEffect, useRef } from "react";

/* small "m", underscore, tall zero — all sit on one baseline (row 7) */
const M = ["##.##", "#.#.#", "#.#.#", "#...#"];
const U = ["#####"];
const Z = [".###.", "#...#", "#...#", "#...#", "#...#", "#...#", ".###."];
const Z_BLINK = [".....", ".....", ".....", ".###.", ".....", ".....", "....."];

const COLS = 17;
const ROWS = 9;

function build(zero: string[]): Set<string> {
  const s = new Set<string>();
  const put = (g: string[], ox: number, oy: number) =>
    g.forEach((row, y) =>
      [...row].forEach((c, x) => c === "#" && s.add(`${ox + x},${oy + y}`)),
    );
  put(M, 0, 4);
  put(U, 6, 7);
  put(Z, 12, 1);
  if (zero === Z_BLINK) {
    // swap eye for the closed lid
    for (const k of [...s]) if (+k.split(",")[0] >= 12) s.delete(k);
    put(Z_BLINK, 12, 1);
  }
  return s;
}

export default function PixelFace() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const OPEN = build(Z);
    const SHUT = build(Z_BLINK);
    let blinkAt = 2.5;
    let accent = getComputedStyle(document.documentElement)
      .getPropertyValue("--accent")
      .trim();
    const onAccent = (e: Event) => (accent = (e as CustomEvent).detail);
    window.addEventListener("accent", onAccent);

    // per-cell state: brightness 0..1, target, delay
    const cells = Array.from({ length: COLS * ROWS }, (_, i) => ({
      x: i % COLS,
      y: Math.floor(i / COLS),
      v: 0,
      delay: Math.random() * 0.8,
    }));

    let w = 0, h = 0, cs = 0, dpr = 1;
    const resize = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      const r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      cs = Math.floor(Math.min(w / COLS, h / ROWS));
    };
    resize();
    addEventListener("resize", resize);

    const mouse = { x: -999, y: -999 };
    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    };
    addEventListener("pointermove", move);

    const t0 = performance.now();
    let raf = 0;
    const frame = (now: number) => {
      const t = (now - t0) / 1000;
      if (t > blinkAt + 0.16) blinkAt = t + 2.5 + Math.random() * 3; // next blink
      const blinking = !reduce && t > blinkAt && t < blinkAt + 0.16;
      const target = blinking ? SHUT : OPEN;
      // gentle drift: the whole face floats and sways
      const dx = reduce ? 0 : Math.sin(t * 0.9) * cs * 0.22;
      const dy = reduce ? 0 : Math.sin(t * 1.3 + 1) * cs * 0.18;
      const ox = (w - cs * COLS) / 2 + dx, oy = (h - cs * ROWS) / 2 + dy;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      for (const c of cells) {
        const on = target.has(`${c.x},${c.y}`);
        const intro = Math.min(1, Math.max(0, (t - c.delay) / 0.3));
        const goal = reduce ? (OPEN.has(`${c.x},${c.y}`) ? 1 : 0) : on ? intro : 0;
        c.v += (goal - c.v) * (reduce ? 1 : blinking || c.x >= 12 ? 0.6 : 0.14);

        const px = ox + c.x * cs + cs / 2, py = oy + c.y * cs + cs / 2;
        const d = Math.hypot(mouse.x - px, mouse.y - py);
        const near = Math.max(0, 1 - d / (cs * 3));
        const idle = on && !reduce ? 0.06 * Math.sin(t * 2 + c.x * 0.7 + c.y) : 0;

        // ghost grid dot (always faintly visible)
        ctx.fillStyle = accent;
        ctx.globalAlpha = 0.12 + near * 0.5;
        const g = cs * 0.1 * (1 + near * 2);
        ctx.fillRect(px - g, py - g, g * 2, g * 2);

        if (c.v > 0.02) {
          const size = cs * 0.86 * (0.55 + 0.45 * c.v) * (1 + near * 0.08);
          ctx.globalAlpha = Math.min(1, c.v + idle);
          ctx.fillStyle = accent;
          ctx.fillRect(px - size / 2, py - size / 2, size, size);
          // inner highlight → pixel "bevel"
          ctx.globalAlpha = 0.18 * c.v;
          ctx.fillStyle = "#fff";
          ctx.fillRect(px - size / 2, py - size / 2, size, size * 0.14);
        }
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", resize);
      removeEventListener("pointermove", move);
      window.removeEventListener("accent", onAccent);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      role="img"
      aria-label="m_0 — a pixel face that blinks"
      className="aspect-[17/9] w-full"
    />
  );
}
