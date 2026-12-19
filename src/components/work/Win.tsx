"use client";

import { useState } from "react";

/** A browser-style window the visitor can scroll and click: either a live page (iframe) or a long screenshot. */
export default function Win({ url, src, img, title, height = 560 }: { url?: string; src?: string; img?: string; title: string; height?: number }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="overflow-hidden rounded-md border border-ink/25 bg-bg shadow-[6px_6px_0_0_rgba(0,0,0,.18)]">
      <div className="flex items-center gap-3 border-b border-ink/15 bg-bg2 px-3 py-2">
        <span className="flex gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-ink/25" /><i className="h-2.5 w-2.5 rounded-full bg-ink/25" /><i className="h-2.5 w-2.5 rounded-full bg-ink/25" /></span>
        <span className="min-w-0 flex-1 truncate rounded bg-bg px-2 py-0.5 font-mono text-[11px] text-ink/60">{url ?? title}</span>
        {url && <a href={url} target="_blank" rel="noopener noreferrer" className="font-mono text-[11px] uppercase tracking-widest text-accent hover:underline">open ↗</a>}
      </div>
      <div className="relative overflow-auto bg-white" style={{ height }} tabIndex={0} aria-label={`${title}, scrollable`}>
        {img ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={img} alt={title} loading="lazy" className="block w-full" />
        ) : (
          <>
            {!loaded && <div className="absolute inset-0 grid place-items-center font-mono text-xs uppercase tracking-widest text-ink/50">[ loading ]</div>}
            <iframe src={src} title={title} loading="lazy" onLoad={() => setLoaded(true)} className="absolute inset-0 h-full w-full border-0" />
          </>
        )}
      </div>
    </div>
  );
}
