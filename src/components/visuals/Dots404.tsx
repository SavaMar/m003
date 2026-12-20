"use client";

import { useEffect, useRef } from "react";

/* "404" built from dots on a 5×7 grid. Every dot drifts a little around its home spot,
   and the pointer pushes the dots away. */

const GLYPH: Record<string, string[]> = {
  "4": ["...#.", "..##.", ".#.#.", "#..#.", "#####", "...#.", "...#."],
  "0": [".###.", "#...#", "#..##", "#.#.#", "##..#", "#...#", ".###."],
};

export default function Dots404({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: -9999, y: -9999 };
    let w = 0, h = 0, dpr = 1, visible = true;
    let dots: { x: number; y: number; p: number }[] = [];
    let step = 10;

    const resize = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      const r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      canvas.width = Math.floor(w * dpr); canvas.height = Math.floor(h * dpr);
      // 3 glyphs × 5 cols + 2 gaps of 2 cols = 19 columns; 7 rows. Each cell holds a 2×2 block of dots.
      const sub = 2;
      step = Math.min(w / (19 * sub), h / (7 * sub));
      const ox = (w - 19 * sub * step) / 2, oy = (h - 7 * sub * step) / 2;
      dots = [];
      "404".split("").forEach((ch, gi) => {
        GLYPH[ch].forEach((row, y) => [...row].forEach((c, x) => {
          if (c !== "#") return;
          for (let i = 0; i < sub * sub; i++) {
            const cx = (gi * 7 + x) * sub + (i % sub), cy = y * sub + Math.floor(i / sub);
            dots.push({ x: ox + (cx + 0.5) * step, y: oy + (cy + 0.5) * step, p: Math.random() * 6.28 });
          }
        }));
      });
      if (reduce) draw(0);
    };

    const draw = (t: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
      const wob = step * 0.35;
      for (const d of dots) {
        let x = d.x + Math.sin(t * 1.3 + d.p) * wob;
        let y = d.y + Math.cos(t * 1.7 + d.p * 1.3) * wob;
        const dx = x - mouse.x, dy = y - mouse.y, d2 = dx * dx + dy * dy;
        if (d2 < 90 * 90 && d2 > 0) {
          const k = (1 - Math.sqrt(d2) / 90) * step * 3, m = Math.sqrt(d2);
          x += (dx / m) * k; y += (dy / m) * k;
        }
        ctx.beginPath();
        ctx.arc(x, y, step * 0.28, 0, 6.28);
        ctx.fill();
      }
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

    let raf = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (visible) draw(now / 1000);
    };
    if (!reduce) raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", resize);
      removeEventListener("pointermove", move);
      io.disconnect();
    };
  }, []);

  return <canvas ref={ref} role="img" aria-label="404" className={className} />;
}
