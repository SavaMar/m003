"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/hooks";

type P = { d: string };

/** Three lines from the end of the heading ([data-flow-origin]) to the top of each card ([data-flow-target]),
 *  with dots travelling along them. Reads positions from its parent, so it needs a `relative` parent.
 *  Desktop and tablet only (hidden below md). */
export default function FlowLines() {
  const ref = useRef<SVGSVGElement>(null);
  const [paths, setPaths] = useState<P[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const reduced = useReducedMotion();

  useEffect(() => {
    const host = ref.current?.parentElement;
    if (!host) return;
    const measure = () => {
      const o = host.querySelector<HTMLElement>("[data-flow-origin]");
      const ts = [...host.querySelectorAll<HTMLElement>("[data-flow-target]")];
      const hb = host.getBoundingClientRect();
      if (!o || !ts.length || innerWidth < 768) return setPaths([]);
      const ob = o.getBoundingClientRect();
      const ox = ob.left - hb.left, oy = ob.bottom - hb.top + 6;
      setSize({ w: hb.width, h: hb.height });
      setPaths(ts.map((t) => {
        const tb = t.getBoundingClientRect();
        const tx = tb.left - hb.left + tb.width / 2, ty = tb.top - hb.top;
        const m = oy + (ty - oy) * 0.55;
        return { d: `M${ox.toFixed(1)} ${oy.toFixed(1)} C${ox.toFixed(1)} ${m.toFixed(1)} ${tx.toFixed(1)} ${m.toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)}` };
      }));
    };
    measure();
    const ts = [setTimeout(measure, 300), setTimeout(measure, 1200)];
    const ro = new ResizeObserver(measure);
    ro.observe(host);
    addEventListener("resize", measure);
    return () => { ts.forEach(clearTimeout); ro.disconnect(); removeEventListener("resize", measure); };
  }, []);

  return (
    <svg ref={ref} aria-hidden className="pointer-events-none absolute left-0 top-0 hidden overflow-visible md:block" width={size.w} height={size.h} viewBox={`0 0 ${size.w || 1} ${size.h || 1}`}>
      {paths.map((p, i) => (
        <g key={`${i}-${p.d}`}>
          <path d={p.d} fill="none" stroke="var(--accent)" strokeOpacity=".45" strokeWidth="1.5" strokeDasharray="2 6" strokeLinecap="round" />
          {!reduced && [0, 1].map((k) => (
            <circle key={k} r="3.5" fill="var(--accent)" opacity="0">
              <animateMotion dur="3.4s" begin={`${i * 0.45 + k * 1.7}s`} repeatCount="indefinite" path={p.d} keyPoints="0;1" keyTimes="0;1" calcMode="linear" />
              <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.85;1" dur="3.4s" begin={`${i * 0.45 + k * 1.7}s`} repeatCount="indefinite" />
            </circle>
          ))}
        </g>
      ))}
    </svg>
  );
}
