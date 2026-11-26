import { ArrowLeft, Printer } from 'lucide-react';
import { useEffect } from 'react';
import { Link } from 'react-router';
import { useForcedLightTheme } from '@/app/providers/ThemeProvider';
import { BrandLockup } from '@/components/brand/BrandLogo';
import { COMPANY_ADDRESS, COMPANY_EMAIL, COMPANY_NAME, COMPANY_PHONE, PRODUCT_NAME } from '@/config/brand';
import { useSiteScale } from '@/features/marketing/hooks/useSiteScale';
import { LEGAL_DOCS, LEGAL_EFFECTIVE, LEGAL_VERSION, type Clause, type LegalKind } from '@/features/marketing/pages/legal.content';

const ORDER: LegalKind[] = ['terms', 'privacy', 'refund', 'service'];
const ROUTE: Record<LegalKind, string> = { terms: '/terms', privacy: '/privacy', refund: '/refund', service: '/service-policy' };

/** One numbered clause (3.2), with its lettered list when it has one. */
function ClauseView({ n, clause }: { n: string; clause: Clause }) {
  const text = typeof clause === 'string' ? clause : clause.text;
  const list = typeof clause === 'string' ? null : clause.list;
  return (
    <div className="mt-3 grid grid-cols-[3rem_1fr] gap-x-2 sm:grid-cols-[3.5rem_1fr]">
      <span className="pt-0.5 text-sm font-semibold tabular-nums text-slate-500">{n}</span>
      <div>
        <p className="leading-relaxed text-slate-700">{text}</p>
        {list && (
          <ol className="mt-2 list-[lower-alpha] space-y-1.5 pl-6 leading-relaxed text-slate-700 marker:font-medium marker:text-slate-500">
            {list.map((item) => <li key={item}>{item}</li>)}
          </ol>
        )}
      </div>
    </div>
  );
}

/** The four public policies: Terms and Conditions, Privacy, Refund and Cancellation, Service Delivery. */
export function LegalPage({ kind }: { kind: LegalKind }) {
  useSiteScale();
  useForcedLightTheme();
  const doc = LEGAL_DOCS[kind];
  useEffect(() => { document.title = `${doc.title} | ${PRODUCT_NAME}`; }, [doc.title]);
  // A new page always opens at its top, not where the page before was scrolled to.
  useEffect(() => { window.scrollTo(0, 0); }, [kind]);

  return (
    <div className="min-h-dvh bg-white text-slate-800">
      <header className="border-b border-slate-200">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-3 sm:px-8">
          <Link to="/" aria-label={`${PRODUCT_NAME} home`}><BrandLockup size="sm" /></Link>
          <button type="button" onClick={() => window.print()} className="hidden items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold text-slate-600 ring-1 ring-slate-300 hover:bg-slate-50 sm:inline-flex print:hidden"><Printer size={15} /> Print</button>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-8">
        <Link to="/" className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700 hover:underline print:hidden"><ArrowLeft size={15} /> Back to {PRODUCT_NAME}</Link>

        <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">{COMPANY_NAME}</p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-slate-900 sm:text-5xl">{doc.title}</h1>
        <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-1 text-sm text-slate-500">
          <div className="flex gap-1.5"><dt className="font-semibold text-slate-600">Effective date:</dt><dd>{LEGAL_EFFECTIVE}</dd></div>
          <div className="flex gap-1.5"><dt className="font-semibold text-slate-600">Version:</dt><dd>{LEGAL_VERSION}</dd></div>
        </dl>
        <p className="mt-6 rounded-xl border-l-4 border-orange-500 bg-orange-50/60 px-4 py-3 leading-relaxed text-slate-700">{doc.intro}</p>

        <nav aria-label="Contents" className="mt-8 rounded-xl border border-slate-200 bg-slate-50/70 p-5">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-600">Contents</h2>
          <ol className="mt-3 text-[15px] sm:columns-2 sm:gap-x-8">
            {doc.sections.map((s, i) => (
              <li key={s.title} className="flex gap-2 break-inside-avoid py-0.5">
                <span className="w-6 shrink-0 text-right tabular-nums text-slate-400">{i + 1}.</span>
                <a href={`#s${i + 1}`} className="text-primary-700 hover:underline">{s.title}</a>
              </li>
            ))}
          </ol>
        </nav>

        {doc.sections.map((s, i) => (
          <section key={s.title} id={`s${i + 1}`} className="scroll-mt-6 pt-9">
            <h2 className="flex gap-3 border-b border-slate-200 pb-2 text-xl font-bold text-slate-900"><span className="text-slate-400 tabular-nums">{i + 1}.</span>{s.title}</h2>
            {s.clauses.map((c, j) => <ClauseView key={j} n={`${i + 1}.${j + 1}`} clause={c} />)}
          </section>
        ))}

        <section className="mt-12 rounded-xl border border-slate-200 bg-slate-50 p-5">
          <h2 className="text-lg font-bold text-slate-900">Contact</h2>
          <p className="mt-1 text-slate-700">{COMPANY_NAME}</p>
          <p className="text-slate-700">{COMPANY_ADDRESS}</p>
          <p className="text-slate-700">
            <a className="font-semibold text-primary-700 hover:underline" href={`tel:${COMPANY_PHONE.replace(/\s/g, '')}`}>{COMPANY_PHONE}</a>
            {COMPANY_EMAIL && <> · <a className="font-semibold text-primary-700 hover:underline" href={`mailto:${COMPANY_EMAIL}`}>{COMPANY_EMAIL}</a></>}
          </p>
        </section>

        <nav aria-label="Policies" className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm print:hidden">
          {ORDER.filter((k) => k !== kind).map((k) => <Link key={k} to={ROUTE[k]} className="font-semibold text-primary-700 hover:underline">{LEGAL_DOCS[k].title}</Link>)}
        </nav>
      </main>
    </div>
  );
}
