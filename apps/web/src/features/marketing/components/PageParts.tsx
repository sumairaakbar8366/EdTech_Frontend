import { Building2, ExternalLink, MapPin, Phone } from 'lucide-react';
import type { ReactNode } from 'react';
import { COMPANY_ADDRESS, COMPANY_EMAIL, COMPANY_PHONE, SPONSOR_NAME, SPONSOR_URL } from '@/config/brand';

/** The top of an inner page: what it is, in one line. */
export function PageIntro({ kicker, title, text, children }: { kicker: string; title: string; text: string; children?: ReactNode }) {
  return (
    <section className="relative border-b border-slate-200 bg-slate-50/70 dark:border-white/5" aria-labelledby="page-title">
      <div className="mx-auto max-w-4xl px-4 py-12 text-center sm:px-8 sm:py-16">
        <span className="inline-block border-l-2 border-orange-500 bg-primary-50 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-[0.14em] text-primary-700">{kicker}</span>
        <h1 id="page-title" className="mx-auto mt-3 max-w-3xl font-display font-semibold">{title}</h1>
        <p className="mx-auto mt-3 max-w-2xl text-lg leading-8 text-slate-600">{text}</p>
        {children && <div className="mt-6 flex flex-wrap justify-center gap-3">{children}</div>}
      </div>
    </section>
  );
}

/** Who is behind the product: the company, with its address and phone. */
export function SponsorBlock() {
  return (
    <section aria-label="The company" className="py-14 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-white/10 dark:bg-white/5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary-500/10 text-primary-700"><Building2 size={22} /></span>
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.18em] text-orange-600">Powered by</div>
              <div className="text-xl font-bold text-slate-900 dark:text-white">{SPONSOR_NAME}</div>
            </div>
          </div>
          <p className="mt-4 leading-relaxed text-slate-600">Skool EdTech is built, run and supported by {SPONSOR_NAME}, a company based in Karachi. If you want to meet the people behind it, call or visit us.</p>
          <ul className="mt-4 grid gap-3 text-[15px] text-slate-700 sm:grid-cols-2">
            <li className="flex gap-2.5"><MapPin size={18} className="mt-0.5 shrink-0 text-primary-600" />{COMPANY_ADDRESS}</li>
            <li className="flex gap-2.5"><Phone size={18} className="mt-0.5 shrink-0 text-primary-600" /><a href={`tel:${COMPANY_PHONE.replace(/\s/g, '')}`} className="hover:underline">{COMPANY_PHONE}</a>{COMPANY_EMAIL && <> · <a href={`mailto:${COMPANY_EMAIL}`} className="hover:underline">{COMPANY_EMAIL}</a></>}</li>
          </ul>
          <a href={SPONSOR_URL} target="_blank" rel="noopener" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700 hover:underline">Visit {SPONSOR_NAME} <ExternalLink size={14} /></a>
        </div>
      </div>
    </section>
  );
}
