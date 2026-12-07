/** Ready-made periods for the monitor, as YYYY-MM-DD ranges. Pure: `today` is passed in. */

export type PresetId = 'today' | 'week' | 'last7' | 'last30' | 'month' | 'lastMonth' | 'last90' | 'year' | 'custom';

export const PRESETS: { id: PresetId; label: string }[] = [
  { id: 'today', label: 'Today' },
  { id: 'week', label: 'This week' },
  { id: 'last7', label: 'Last 7 days' },
  { id: 'last30', label: 'Last 30 days' },
  { id: 'month', label: 'This month' },
  { id: 'lastMonth', label: 'Last month' },
  { id: 'last90', label: 'Last 3 months' },
  { id: 'year', label: 'This year' },
  { id: 'custom', label: 'Custom range' },
];

const DAY = 86_400_000;
const parse = (s: string) => new Date(`${s}T00:00:00Z`);
const iso = (d: Date) => d.toISOString().slice(0, 10);
const addDays = (s: string, n: number) => iso(new Date(parse(s).getTime() + n * DAY));

/** The local calendar date of a Date, as YYYY-MM-DD (not the UTC one). */
export function localDate(d = new Date()): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function rangeFor(id: Exclude<PresetId, 'custom'>, today: string): { from: string; to: string } {
  const t = parse(today);
  const y = t.getUTCFullYear(), m = t.getUTCMonth();
  switch (id) {
    case 'today': return { from: today, to: today };
    case 'week': { const dow = (t.getUTCDay() + 6) % 7; return { from: addDays(today, -dow), to: today }; }
    case 'last7': return { from: addDays(today, -6), to: today };
    case 'last30': return { from: addDays(today, -29), to: today };
    case 'month': return { from: iso(new Date(Date.UTC(y, m, 1))), to: today };
    case 'lastMonth': return { from: iso(new Date(Date.UTC(y, m - 1, 1))), to: iso(new Date(Date.UTC(y, m, 0))) };
    case 'last90': return { from: addDays(today, -89), to: today };
    case 'year': return { from: iso(new Date(Date.UTC(y, 0, 1))), to: today };
  }
}

/** "26 Oct – 26 Nov 2026" */
export function rangeLabel(from: string, to: string): string {
  const f = (s: string, withYear: boolean) => parse(s).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', ...(withYear && { year: 'numeric' }), timeZone: 'UTC' });
  return from === to ? f(to, true) : `${f(from, parse(from).getUTCFullYear() !== parse(to).getUTCFullYear())} – ${f(to, true)}`;
}

/** The label under a trend bar for a bucket that starts on `date`. */
export function bucketLabel(date: string, g: 'day' | 'week' | 'month'): string {
  const d = parse(date);
  if (g === 'month') return d.toLocaleDateString('en-GB', { month: 'short', year: '2-digit', timeZone: 'UTC' });
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
}
