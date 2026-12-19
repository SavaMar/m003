/** Cookie consent: tiny store shared by the banner, the footer link and the GTM loader. */

export const GTM_ID = "GTM-KQDKNP8H";
const KEY = "m003-consent-v1";

export type Choice = "all" | "essential" | null;

const listeners = new Set<() => void>();
let reopened = false;
const emit = () => listeners.forEach((l) => l());

export const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => { listeners.delete(l); };
};

const read = (): Choice => {
  try {
    const v = localStorage.getItem(KEY);
    return v === "all" || v === "essential" ? v : null;
  } catch { return null; }
};

/** one primitive string, so useSyncExternalStore stays stable: "all|open", "essential|closed", "none|open"… */
export const snapshot = () => `${read() ?? "none"}|${reopened || read() === null ? "open" : "closed"}`;
export const serverSnapshot = () => "server";

export function setChoice(c: Exclude<Choice, null>) {
  const before = read();
  try { localStorage.setItem(KEY, c); } catch {}
  reopened = false;
  // Analytics already running in this page cannot be unloaded, so reload when someone withdraws consent
  if (before === "all" && c === "essential") { location.reload(); return; }
  emit();
}

export function openSettings() { reopened = true; emit(); }
