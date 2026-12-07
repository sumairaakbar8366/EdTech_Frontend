import { ChevronDown, Search } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { FAQ, FAQ_GROUPS, type FaqItem } from '@/features/marketing/content/faq.content';

/** Questions and answers as an accordion (one open at a time), optionally narrowed to some groups. */
export function Faq({ groups, grouped = true }: { groups?: FaqItem['group'][]; grouped?: boolean }) {
  const [open, setOpen] = useState<string | null>(null);
  const shown = FAQ.filter((f) => !groups || groups.includes(f.group));
  const item = (f: FaqItem) => (
    <div key={f.q} className="border-b border-slate-200 dark:border-white/10">
      <h3 className="!m-0 !text-base !font-semibold !leading-snug !tracking-normal">
        <button type="button" aria-expanded={open === f.q} onClick={() => setOpen(open === f.q ? null : f.q)} className="flex w-full items-center justify-between gap-4 py-4 text-left text-slate-900 hover:text-primary-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 dark:text-white">
          <span>{f.q}</span>
          <ChevronDown size={18} className={`shrink-0 text-slate-400 transition ${open === f.q ? 'rotate-180' : ''}`} />
        </button>
      </h3>
      {open === f.q && <p className="pb-4 pr-8 text-[15px] leading-relaxed text-slate-600">{f.a}</p>}
    </div>
  );
  if (!grouped) return <div className="border-t border-slate-200 dark:border-white/10">{shown.map(item)}</div>;
  return (
    <div className="space-y-8">
      {FAQ_GROUPS.filter((g) => shown.some((f) => f.group === g.id)).map((g) => (
        <section key={g.id} aria-label={g.label}>
          <div className="mb-1 text-xs font-bold uppercase tracking-[0.18em] text-orange-600">{g.label}</div>
          <div className="border-t border-slate-200 dark:border-white/10">{shown.filter((f) => f.group === g.id).map(item)}</div>
        </section>
      ))}
    </div>
  );
}

/** The Help page's FAQ: search it, or narrow it to one subject. */
export function FaqBrowser() {
  const [group, setGroup] = useState<FaqItem['group'] | 'all'>('all');
  const [q, setQ] = useState('');
  const [open, setOpen] = useState<string | null>(null);
  const term = q.trim().toLowerCase();
  const shown = FAQ.filter((f) => (group === 'all' || f.group === group) && (!term || `${f.q} ${f.a}`.toLowerCase().includes(term)));
  const chip = (on: boolean) => `rounded-full px-3.5 py-1.5 text-sm font-semibold ring-1 transition ${on ? 'bg-orange-500 text-white ring-orange-500' : 'bg-white text-slate-600 ring-slate-300 hover:bg-slate-100'}`;
  return (
    <div>
      <label className="relative block">
        <span className="sr-only">Search the questions</span>
        <Search size={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search the questions" className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-10 pr-4 text-[15px] text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200" />
      </label>
      <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Subjects">
        <button type="button" role="tab" aria-selected={group === 'all'} onClick={() => setGroup('all')} className={chip(group === 'all')}>All</button>
        {FAQ_GROUPS.map((g) => <button key={g.id} type="button" role="tab" aria-selected={group === g.id} onClick={() => setGroup(g.id)} className={chip(group === g.id)}>{g.label}</button>)}
      </div>
      <div className="mt-5 border-t border-slate-200">
        {shown.map((f) => (
          <div key={f.q} className="border-b border-slate-200">
            <h3 className="!m-0 !text-base !font-semibold !leading-snug !tracking-normal">
              <button type="button" aria-expanded={open === f.q} onClick={() => setOpen(open === f.q ? null : f.q)} className="flex w-full items-center justify-between gap-4 py-4 text-left text-slate-900 hover:text-primary-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500">
                <span>{f.q}</span>
                <ChevronDown size={18} className={`shrink-0 text-slate-400 transition ${open === f.q ? 'rotate-180' : ''}`} />
              </button>
            </h3>
            {open === f.q && <p className="pb-4 pr-8 text-[15px] leading-relaxed text-slate-600">{f.a}</p>}
          </div>
        ))}
        {shown.length === 0 && <p className="py-8 text-center text-slate-600">No question matches “{q}”. Try other words, or <Link to="/contact" className="font-semibold text-primary-700 hover:underline">write to us</Link>.</p>}
      </div>
    </div>
  );
}
