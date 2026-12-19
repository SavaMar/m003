/** Which days a call can be proposed on: weekdays only, no Swiss public holidays, no blocked dates. */

/** Add your own days off here as "YYYY-MM-DD". */
export const BLOCKED_DATES: string[] = [];

export const TIMES = ["09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00"] as const;

const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

/** Easter Sunday (Meeus/Jones/Butcher) */
function easter(y: number) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100;
  const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(y, month - 1, day);
}

/** Holidays observed in most Swiss cantons (New Year, Berchtoldstag, Easter, Ascension, Whit Monday, 1 Aug, Christmas). */
export function swissHolidays(year: number): Set<string> {
  const e = easter(year);
  return new Set([
    `${year}-01-01`, `${year}-01-02`,
    iso(addDays(e, -2)), iso(addDays(e, 1)), iso(addDays(e, 39)), iso(addDays(e, 50)),
    `${year}-08-01`, `${year}-12-25`, `${year}-12-26`,
  ]);
}

export function isBookable(d: Date) {
  if (d.getDay() === 0 || d.getDay() === 6) return false;
  const key = iso(d);
  return !swissHolidays(d.getFullYear()).has(key) && !BLOCKED_DATES.includes(key);
}

export const isBookableIso = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return !!y && isBookable(new Date(y, m - 1, d));
};

/** next `n` bookable days, starting tomorrow */
export function nextBookableDays(n: number): { iso: string; wd: string; d: string; m: string }[] {
  const out = [];
  let d = new Date();
  while (out.length < n) {
    d = addDays(d, 1);
    if (!isBookable(d)) continue;
    out.push({
      iso: iso(d),
      wd: d.toLocaleDateString("en-GB", { weekday: "short" }),
      d: String(d.getDate()),
      m: d.toLocaleDateString("en-GB", { month: "short" }),
    });
  }
  return out;
}
