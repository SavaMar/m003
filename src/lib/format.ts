/** Locale-independent number formatting. Intl/toLocaleString("de-CH") differs between server and browser
 *  (’ vs '), which causes hydration errors, so we format by hand: 1'650, 12.5 */
export function num(n: number, maxDecimals = 0): string {
  const f = 10 ** maxDecimals;
  const r = Math.round(n * f) / f;
  const [int, dec] = Math.abs(r).toString().split(".");
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, "'");
  return `${r < 0 ? "-" : ""}${grouped}${dec ? "." + dec : ""}`;
}
