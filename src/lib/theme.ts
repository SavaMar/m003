/** Accent colour helpers. The inline boot script in app/layout.tsx mirrors onColor(). */
export const ACCENT_KEY = "m003-accent-v2";

export const PRESETS = [
  { name: "signal orange", hex: "#ff4a00" },
  { name: "salmon", hex: "#f4978e" },
  { name: "hot pink", hex: "#f24a6c" },
  { name: "lime", hex: "#d4f26a" },
  { name: "violet", hex: "#9b5cf6" },
  { name: "cyan", hex: "#2fc7d0" },
] as const;

/** readable text colour for a given accent */
export function onColor(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.35 ? "#111111" : "#fffaf5";
}

export function applyAccent(hex: string) {
  const root = document.documentElement;
  root.style.setProperty("--accent", hex);
  root.style.setProperty("--on-accent", onColor(hex));
  window.dispatchEvent(new CustomEvent("accent", { detail: hex }));
}
