import { Lock, Sparkles } from 'lucide-react';
import { AreaLink } from '@/app/router/area';
import { Badge, Card, type Tone } from '@/components/ui';
import type { Level, Locked } from '@/features/monitoring/monitoring';

export const LEVELS: Record<Level, { label: string; tone: Tone; bar: string }> = {
  excellent: { label: 'Excellent', tone: 'emerald', bar: 'bg-emerald-500' },
  good: { label: 'Good', tone: 'sky', bar: 'bg-sky-500' },
  support: { label: 'Needs support', tone: 'amber', bar: 'bg-amber-500' },
  risk: { label: 'At risk', tone: 'rose', bar: 'bg-rose-500' },
};

/** The bar colour for a percentage, on the same scale as the levels. */
export const barFor = (v: number) => (v >= 80 ? LEVELS.excellent.bar : v >= 65 ? LEVELS.good.bar : v >= 50 ? LEVELS.support.bar : LEVELS.risk.bar);

/** A percentage with a small bar; a dash when the school has recorded nothing for it. */
export function Meter({ value, wide = false }: { value: number | null; wide?: boolean }) {
  if (value === null) return <span className="text-slate-400" title="Nothing recorded in this period">—</span>;
  if (wide) {
    // Big figure: used in the detail cards, where the bar always shows.
    return (
      <span className="inline-flex items-center gap-3">
        <span className="text-xl font-bold tabular-nums text-slate-900 dark:text-white">{value}%</span>
        <span aria-hidden className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10"><span className={`block h-full rounded-full ${barFor(value)}`} style={{ width: `${Math.min(100, value)}%` }} /></span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-2">
      <span className="w-12 text-right text-sm font-semibold tabular-nums text-slate-800 dark:text-slate-100">{value}%</span>
      <span aria-hidden className="hidden h-1.5 w-14 overflow-hidden rounded-full bg-slate-200 sm:block dark:bg-white/10">
        <span className={`block h-full rounded-full ${barFor(value)}`} style={{ width: `${Math.min(100, value)}%` }} />
      </span>
    </span>
  );
}

export function ScoreBadge({ score, level }: { score: number | null; level: Level | null }) {
  if (score === null || !level) return <Badge tone="slate">No data</Badge>;
  return <Badge tone={LEVELS[level].tone}>{score} · {LEVELS[level].label}</Badge>;
}

/** Bars for a percentage over time, always on a 0 to 100 scale; an empty period is a faint stub. */
export function TrendBars({ label, points }: { label: string; points: { label: string; value: number | null; note?: string }[] }) {
  const every = Math.max(1, Math.ceil(points.length / 8));
  return (
    <figure aria-label={label} className="overflow-x-auto pb-1">
      <div style={{ minWidth: points.length * 18 }}>
        <div className="relative flex h-40 items-end gap-1 border-b border-slate-300/70 dark:border-white/15">
          {[25, 50, 75].map((f) => <span key={f} aria-hidden className="pointer-events-none absolute inset-x-0 border-t border-dashed border-slate-300/50 dark:border-white/10" style={{ bottom: `${f}%` }} />)}
          {points.map((p, i) => (
            <span key={i} className="group relative flex h-full flex-1 items-end justify-center" title={`${p.label}: ${p.value === null ? 'nothing recorded' : `${p.value}%`}${p.note ? ` · ${p.note}` : ''}`}>
              {p.value === null
                ? <span className="block h-1 w-full max-w-8 rounded bg-slate-200 dark:bg-white/10" />
                : <span className={`block w-full max-w-8 rounded-t ${barFor(p.value)}`} style={{ height: `${Math.max(2, p.value)}%` }} />}
            </span>
          ))}
        </div>
        <div className="mt-1 flex gap-1">
          {points.map((p, i) => <span key={i} className="flex-1 truncate text-center text-[10px] text-slate-500">{i % every === 0 ? p.label : ''}</span>)}
        </div>
      </div>
    </figure>
  );
}

/** What the free trial shows instead of the monitor: what it contains, and how to get it. */
export function LockedCard({ locked, title }: { locked: Locked; title: string }) {
  return (
    <Card tone="amber">
      <Badge tone="amber"><Lock size={12} /> Part of the paid plans</Badge>
      <h2 className="mt-3 font-display text-2xl font-bold text-slate-900 dark:text-white">{title}</h2>
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {locked.covers.map((c) => <li key={c} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-200"><Sparkles size={15} className="mt-0.5 shrink-0 text-amber-500" />{c}</li>)}
      </ul>
      {locked.daysLeft !== null && <p className="mt-3 text-sm text-slate-500">{locked.daysLeft} trial days left.</p>}
      <AreaLink to="/plans-and-billing" className="mt-5 inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-base font-bold uppercase tracking-wide text-white shadow-depth-1 hover:brightness-110">See plans</AreaLink>
      <p className="mt-2 text-xs text-slate-500">Only the school admin can change the plan.</p>
    </Card>
  );
}

export const METRIC_NOTE = 'A score blends what the school records: attendance, homework handed in on time, and exam results. A part with nothing recorded is left out, never counted against anyone.';
