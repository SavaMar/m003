"use client";

import { useState } from "react";
import type { Site } from "@/content/work";
import Win from "./Win";

export default function SiteCompare({ s }: { s: Site }) {
  const [tab, setTab] = useState<"old" | "new">("new");
  const tabs = [["old", "Before"], ["new", "After · live"]] as const;
  return (
    <div>
      <div className="mb-3 flex gap-2" role="tablist">
        {tabs.map(([k, l]) => (
          <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}
            className={`rounded border px-3 py-1.5 font-mono text-xs uppercase tracking-widest transition-colors ${tab === k ? "border-accent bg-accent text-on-accent" : "border-ink/25 hover:border-accent"}`}>{l}</button>
        ))}
      </div>
      {tab === "old"
        ? <Win key="old" img={s.oldImage} url={s.oldUrl} title={`${s.name}, old website`} />
        : <Win key="new" src={s.newUrl} url={s.newUrl} title={`${s.name}, new website`} />}
      <p className="mt-2 font-mono text-[11px] text-ink/55">Scroll inside the window. It is the real page.</p>
    </div>
  );
}
