import { ExternalLink } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { publicScholarshipService, type TierKey, type WallSponsor } from '@/features/sponsorship/openScholarships';

/** Logo box and name size per tier: the bigger the gift, the bigger the place. */
const SIZE: Record<TierKey, { box: string; name: string }> = {
  platinum: { box: 'h-32 w-56 sm:h-36 sm:w-64', name: 'text-xl' },
  gold: { box: 'h-24 w-44', name: 'text-lg' },
  silver: { box: 'h-16 w-32', name: 'text-base' },
  supporter: { box: 'h-12 w-24', name: 'text-sm' },
};
const TITLE: Record<TierKey, string> = { platinum: 'Platinum sponsors', gold: 'Gold sponsors', silver: 'Silver sponsors', supporter: 'With thanks to' };

function Card({ s, tier }: { s: WallSponsor; tier: TierKey }) {
  const size = SIZE[tier];
  const body = (
    <div className="flex flex-col items-center gap-2 text-center">
      <div className={`grid place-items-center rounded-2xl border border-slate-200 bg-white p-3 shadow-sm dark:border-white/10 ${size.box}`}>
        {s.hasLogo ? <img src={publicScholarshipService.logoUrl(s.id)} alt={s.name} loading="lazy" className="max-h-full max-w-full object-contain" /> : <span className={`font-bold text-slate-700 ${size.name}`}>{s.name}</span>}
      </div>
      {s.hasLogo && <span className={`font-semibold text-slate-800 ${size.name}`}>{s.name}</span>}
      {s.tagline && tier !== 'supporter' && <span className="max-w-[16rem] text-sm text-slate-500">{s.tagline}</span>}
    </div>
  );
  return s.websiteUrl ? <a href={s.websiteUrl} target="_blank" rel="noopener noreferrer sponsored" aria-label={`${s.name} (opens their website)`} className="group inline-flex items-center gap-1 hover:opacity-90">{body}<ExternalLink size={12} className="self-start text-slate-400 opacity-0 group-hover:opacity-100" /></a> : body;
}

/** The people and companies that fund the scholarships, biggest givers largest. Shows nothing until there is a sponsor to thank. */
export function SponsorWall() {
  const q = useQuery({ queryKey: ['public', 'sponsor-wall'], queryFn: publicScholarshipService.wall, staleTime: 5 * 60_000 });
  const tiers = q.data?.tiers ?? [];
  if (!tiers.length) return null;
  return (
    <section id="sponsors" className="py-14 sm:py-16" aria-label="Our sponsors">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="text-center"><span className="inline-block border-l-2 border-orange-500 bg-primary-50 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-[0.14em] text-primary-700">Our sponsors</span><h2 className="mt-3 font-display font-semibold">They make it possible</h2><p className="mx-auto mt-2 max-w-2xl text-slate-600">Every scholarship is paid for by people who believe a good student should not stop for lack of fees. Thank you.</p></div>
        <div className="mt-8 space-y-10">
          {tiers.map((t) => (
            <div key={t.key}>
              <h3 className="mb-4 text-center text-sm font-bold uppercase tracking-[0.18em] text-slate-500">{TITLE[t.key]}</h3>
              <div className="flex flex-wrap items-start justify-center gap-6 sm:gap-8">{t.sponsors.map((s) => <Card key={s.id} s={s} tier={t.key} />)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
