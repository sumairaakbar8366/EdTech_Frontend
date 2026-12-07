import { BrandLockup } from '@/components/brand/BrandLogo';
import { publicScholarshipService } from '@/features/sponsorship/openScholarships';
import { TIER_LABEL, type ImpactReport } from '@/features/sponsorship/openScholarships';
import { pkr } from '@/features/sponsorship/sponsorship';
import { formatDate } from '@/lib/format';

const Stat = ({ label, value, sub }: { label: string; value: string | number; sub?: string }) => (
  <div className="rounded-xl border border-slate-200 bg-white p-4 text-center"><div className="text-3xl font-extrabold text-slate-900">{value}</div><div className="mt-1 text-sm font-semibold text-slate-600">{label}</div>{sub && <div className="text-xs text-slate-400">{sub}</div>}</div>
);

/** A sponsor's impact report: what the money did. Totals and places only, never a child's name. */
export function ImpactReportView({ r }: { r: ImpactReport }) {
  const t = r.totals;
  return (
    <article className="space-y-6 text-slate-800">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div className="flex items-center gap-4">
          {r.sponsor.hasLogo && <img src={publicScholarshipService.logoUrl(r.sponsor.id)} alt="" className="h-14 w-auto max-w-[9rem] object-contain" />}
          <div><div className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">Impact report</div><h1 className="!m-0 text-2xl font-extrabold">{r.sponsor.name}</h1>{r.sponsor.tagline && <p className="text-sm text-slate-500">{r.sponsor.tagline}</p>}</div>
        </div>
        <div className="text-right text-sm text-slate-500"><BrandLockup size="sm" /><div className="mt-1">As of {formatDate(r.generatedAt)}</div></div>
      </header>

      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4" aria-label="In numbers">
        <Stat label="Given" value={pkr(t.given)} sub={t.tier ? `${TIER_LABEL[t.tier]} sponsor` : undefined} />
        <Stat label="Schools reached" value={t.schools} sub={t.schoolsAccepted ? `${t.schoolsAccepted} accepted` : undefined} />
        <Stat label="Students put forward" value={t.students} sub={t.sat ? `${t.sat} sat the test` : undefined} />
        <Stat label="Students who won" value={t.winners} sub={t.rating ? `${t.rating} ★ feedback` : undefined} />
      </section>

      {r.provinces.length > 0 && (
        <section><h2 className="mb-2 !text-lg font-bold">Where it reached</h2>
          <table className="w-full text-sm"><thead><tr className="border-b border-slate-300 text-left text-xs uppercase tracking-wider text-slate-500"><th className="py-1.5">Province</th><th className="text-right">Schools</th><th className="text-right">Students</th><th className="text-right">Won</th></tr></thead>
            <tbody>{r.provinces.map((p) => <tr key={p.province} className="border-b border-slate-100"><td className="py-1.5 font-medium">{p.province}</td><td className="text-right">{p.schools}</td><td className="text-right">{p.students}</td><td className="text-right">{p.won}</td></tr>)}</tbody></table>
        </section>
      )}

      {r.programs.length > 0 && (
        <section><h2 className="mb-2 !text-lg font-bold">Programs you supported</h2>
          <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">{r.programs.map((p) => <li key={p.title} className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm"><div><div className="font-semibold">{p.title}</div><div className="text-xs text-slate-500">{p.status}{p.awardAmount ? ` · ${pkr(p.awardAmount)} each` : ''}{p.slots ? ` · ${p.slots} scholarships` : ''}</div></div><div className="text-right text-slate-600">{p.schools} schools · {p.students} students · <b>{p.winners} won</b></div></li>)}</ul>
        </section>
      )}

      {r.gifts.length > 0 && (
        <section><h2 className="mb-2 !text-lg font-bold">Your gifts</h2>
          <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">{r.gifts.map((g, i) => <li key={i} className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm"><span>{g.kind === 'cash' ? 'Money' : g.description}{g.program ? <span className="text-slate-500"> · {g.program}</span> : ''}</span><span className="whitespace-nowrap text-slate-600">{formatDate(g.contributedOn)} · <b>{pkr(g.amount)}</b></span></li>)}</ul>
        </section>
      )}

      {r.quotes.length > 0 && (
        <section><h2 className="mb-2 !text-lg font-bold">What people said</h2>
          <div className="grid gap-3 sm:grid-cols-3">{r.quotes.map((q, i) => <blockquote key={i} className="rounded-xl bg-slate-50 p-4 text-sm italic text-slate-700">“{q.text}”<footer className="mt-2 text-xs not-italic text-slate-500">A {q.from}</footer></blockquote>)}</div>
        </section>
      )}
      <p className="border-t border-slate-200 pt-3 text-xs text-slate-400">This report shows totals and places only. It never shows a student’s name or a school’s contact details. Powered by Skool EdTech.</p>
    </article>
  );
}
