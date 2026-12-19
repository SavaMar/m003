"use client";

import { useEffect, useRef } from "react";

/* Rising field of signs, Hiro-style: a scatter of dots at the top, then marks, slashes and stars,
   and — densest at the bottom — the studio's own letters: m · 0 · 3. Waves roll through it and
   the pointer stirs it up. */

// density levels, light → dense. Each cell picks (and slowly swaps) a glyph from its level.
const LEVELS: string[][] = [
  ["·", "."],
  [":", "-", "'", "`", "·"],
  ["/", "|", "\\", "+", ":"],
  ["*", "=", "x", "~", "/"],
  ["_", "m", "0", "3", "+"],
  ["#", "M", "0", "3", "B", "m"],
  ["B", "@", "M", "0", "3", "m"],
];

function hash(x: number, y: number) {
  let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}
function noise(x: number, y: number) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

export default function AsciiField({ className = "", from = 0.38 }: { className?: string; from?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const family = getComputedStyle(canvas).fontFamily;
    let accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
    const onAccent = (e: Event) => { accent = (e as CustomEvent).detail; if (reduce) draw(0); };
    window.addEventListener("accent", onAccent);

    let w = 0, h = 0, dpr = 1, cols = 0, rows = 0;
    const FS = 13, CW = 8, CH = 15;
    const mouse = { x: -9999, y: -9999 };
    let visible = true;

    const resize = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      const r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      canvas.width = Math.floor(w * dpr); canvas.height = Math.floor(h * dpr);
      cols = Math.ceil(w / CW); rows = Math.ceil(h / CH);
      if (reduce) draw(0);
    };

    const draw = (t: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.font = `${FS}px ${family}`;
      ctx.textBaseline = "top";
      ctx.fillStyle = accent;

      for (let c = 0; c < cols; c++) {
        // big slow swells + faster ripples, per column → a rolling crest line
        const wave =
          Math.sin(c * 0.021 + t * 0.55) * 0.09 +
          Math.sin(c * 0.047 - t * 0.9) * 0.05 +
          Math.sin(c * 0.11 + t * 1.6) * 0.022 +
          (noise(c * 0.05, t * 0.25) - 0.5) * 0.18;

        for (let r = 0; r < rows; r++) {
          const yn = r / rows;
          let base = (yn + wave - from) / (1 - from);
          // stirred by the pointer
          const dx = (c * CW - mouse.x) / 90, dy = (r * CH - mouse.y) / 70;
          const d2 = dx * dx + dy * dy;
          const stir = d2 < 4 ? (1 - d2 / 4) * 0.5 : 0;

          if (base <= 0 && stir === 0) {
            // the sky: scattered dots that twinkle, now and then a stray m / 0 / 3
            const tw = Math.floor(t * 1.4 + hash(c, r) * 9);
            const p = 0.016 + 0.03 * noise(c * 0.05, r * 0.09 + t * 0.12);
            const q = hash(c * 3 + tw, r);
            if (q < p) {
              ctx.globalAlpha = 0.28 + 0.5 * hash(c, r + 7);
              ctx.fillText(q < p * 0.06 ? "0m3"[Math.floor(hash(c, r + tw) * 3)] : q < p * 0.4 ? "." : "·", c * CW, r * CH);
            }
            continue;
          }

          base = Math.max(0, base) ** 1.3;
          const n1 = noise(c * 0.06 + t * 0.12, r * 0.15 - t * 0.7);
          const n2 = noise(c * 0.24 - t * 0.3, r * 0.3 + t * 0.95);
          let v = base * 1.3 + (n1 - 0.5) * (0.42 + base * 0.5) + (n2 - 0.5) * 0.3 * base - 0.02 + stir;
          if (v <= 0.02) continue;
          v = Math.min(v, 0.999);

          // thin out the lighter levels so the transition reads as rain, not a wall
          if (hash(c + Math.floor(t * 5) * 7, r) > Math.min(1, v * 2.6 + 0.08)) continue;

          const lvl = LEVELS[Math.min(LEVELS.length - 1, Math.floor(v * LEVELS.length))];
          const swap = Math.floor(t * 1.2 + hash(c, r) * 11);
          const g = lvl[Math.floor(hash(c * 5 + swap, r) * lvl.length)];
          ctx.globalAlpha = Math.min(1, 0.32 + v * 0.95);
          ctx.fillText(g, c * CW, r * CH);
        }
      }
      ctx.globalAlpha = 1;
    };

    resize();
    addEventListener("resize", resize);
    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    };
    addEventListener("pointermove", move);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);

    let raf = 0, last = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || now - last < 33) return; // ~30fps
      last = now;
      draw(now / 1000);
    };
    if (!reduce) raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", resize);
      removeEventListener("pointermove", move);
      window.removeEventListener("accent", onAccent);
      io.disconnect();
    };
  }, [from]);

  return <canvas ref={ref} aria-hidden className={`font-mono ${className}`} />;
}
