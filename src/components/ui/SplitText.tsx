"use client";

import { Children, cloneElement, isValidElement, useEffect, useRef } from "react";

/* Headline whose words slide up out of a mask when it scrolls into view.
   Works with nested <span className="..."> highlights: the span's classes move onto each word. */

function split(node: React.ReactNode, cls: string, step: number, idx: { n: number }): React.ReactNode {
  return Children.map(node, (child) => {
    if (typeof child === "string") {
      return child.split(/(\s+)/).map((part, i) => {
        if (!part) return null;
        if (/^\s+$/.test(part)) return " ";
        const d = idx.n++ * step;
        return (
          <span key={i} className="sw">
            <span className={cls} style={{ "--d": `${d}ms` } as React.CSSProperties}>{part}</span>
          </span>
        );
      });
    }
    if (isValidElement<{ className?: string; children?: React.ReactNode }>(child)) {
      if (child.type === "br") return child;
      const merged = `${cls} ${child.props.className ?? ""}`.trim();
      return cloneElement(child, { className: undefined, children: split(child.props.children, merged, step, idx) });
    }
    return child;
  });
}

export default function SplitText({
  children, as: Tag = "h2", className = "", step = 55, immediate = false,
}: {
  children: React.ReactNode; as?: "h1" | "h2" | "h3"; className?: string; step?: number; immediate?: boolean;
}) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current!;
    if (immediate) { const id = requestAnimationFrame(() => el.classList.add("in")); return () => cancelAnimationFrame(id); }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); } }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, [immediate]);

  return <Tag ref={ref} className={`split ${className}`}>{split(children, "", step, { n: 0 })}</Tag>;
}
