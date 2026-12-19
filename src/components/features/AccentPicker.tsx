"use client";

import { useState, useSyncExternalStore } from "react";
import { ACCENT_KEY, PRESETS, applyAccent } from "@/lib/theme";

const subscribe = (cb: () => void) => {
  window.addEventListener("accent", cb);
  return () => window.removeEventListener("accent", cb);
};
/* the pre-paint boot script in layout.tsx has already put the saved accent on <html> */
const read = () => document.documentElement.style.getPropertyValue("--accent").trim() || PRESETS[0].hex;

export default function AccentPicker() {
  const hex = useSyncExternalStore(subscribe, read, () => PRESETS[0].hex);
  const [open, setOpen] = useState(true);

  const set = (v: string) => {
    applyAccent(v);
    localStorage.setItem(ACCENT_KEY, v);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 font-mono text-xs">
      <div className="rounded-md border border-white/15 bg-[#141414]/95 text-[#ece8df] shadow-2xl backdrop-blur">
        <button
          onClick={() => setOpen(!open)}
          className="flex w-full items-center justify-between gap-8 px-3 py-2 uppercase tracking-widest text-accent"
          aria-expanded={open}
        >
          <span>◐ accent</span>
          <span>{open ? "−" : "+"}</span>
        </button>
        {open && (
          <div className="flex flex-col gap-3 border-t border-white/10 p-3">
            <div className="flex gap-2">
              {PRESETS.map((p) => (
                <button
                  key={p.hex}
                  title={p.name}
                  aria-label={p.name}
                  onClick={() => set(p.hex)}
                  className="h-6 w-6 rounded-sm border-2 transition-transform hover:scale-110"
                  style={{ background: p.hex, borderColor: hex === p.hex ? "#fff" : "transparent" }}
                />
              ))}
            </div>
            <label className="flex items-center gap-2">
              <input
                type="color"
                value={hex}
                onChange={(e) => set(e.target.value)}
                className="h-7 w-10 cursor-pointer border-0 bg-transparent p-0"
              />
              <span className="uppercase opacity-70">{hex}</span>
            </label>
          </div>
        )}
      </div>
    </div>
  );
}
