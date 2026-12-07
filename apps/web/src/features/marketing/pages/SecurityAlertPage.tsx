import { useMutation, useQuery } from '@tanstack/react-query';
import { Check, Laptop, ShieldAlert, ShieldCheck } from 'lucide-react';
import { useEffect } from 'react';
import { Link, useParams } from 'react-router';
import { useForcedLightTheme } from '@/app/providers/ThemeProvider';
import { BrandLockup } from '@/components/brand/BrandLogo';
import { PRODUCT_NAME } from '@/config/brand';
import { useSiteScale } from '@/features/marketing/hooks/useSiteScale';
import { errorMessage } from '@/lib/errors';
import { api } from '@/services/api/http';

interface Attempt { name: string; where: string; when: string; device: string; ip: string | null; attempts: number; minutes: number }
type Answer = 'me' | 'not_me';

/**
 * The page the "Was this you?" email links to. Like Google or Instagram: what happened, from which
 * device and when, and two buttons. The link is for one answer and works for 24 hours.
 */
export function SecurityAlertPage() {
  useSiteScale();
  useForcedLightTheme();
  const { token = '' } = useParams();
  useEffect(() => { document.title = `Was this you? | ${PRODUCT_NAME}`; }, []);
  const info = useQuery({ queryKey: ['login-alert', token], queryFn: () => api<Attempt>(`/public/login-alert/${encodeURIComponent(token)}`), retry: false });
  const answer = useMutation({ mutationFn: (a: Answer) => api<{ answer: Answer }>(`/public/login-alert/${encodeURIComponent(token)}`, { method: 'POST', body: { answer: a } }) });
  const done = answer.data?.answer;
  const a = info.data;
  const time = a ? new Date(a.when).toLocaleString('en-GB', { timeZone: 'Asia/Karachi', dateStyle: 'medium', timeStyle: 'short' }) : '';

  return (
    <div className="min-h-dvh bg-slate-50 text-slate-800">
      <header className="border-b border-slate-200 bg-white"><div className="mx-auto flex max-w-2xl items-center px-4 py-3"><Link to="/" aria-label={`${PRODUCT_NAME} home`}><BrandLockup size="sm" /></Link></div></header>
      <main className="mx-auto max-w-2xl px-4 py-10">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          {info.isLoading && <p className="text-slate-500" role="status">Loading…</p>}

          {info.isError && (
            <>
              <span className="grid h-12 w-12 place-items-center rounded-full bg-slate-100 text-slate-500"><ShieldAlert size={26} /></span>
              <h1 className="mt-4 text-2xl font-bold text-slate-900">This link is no longer valid</h1>
              <p className="mt-2 leading-relaxed text-slate-600">{errorMessage(info.error, 'It has expired or was already used.')} If you are worried about your account, sign in and change your password, or write to us.</p>
              <div className="mt-6 flex flex-wrap gap-3"><Link to="/login" className="rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-bold uppercase text-white hover:bg-orange-600">Sign in</Link><Link to="/contact" className="rounded-lg px-5 py-2.5 text-sm font-semibold text-slate-700 ring-1 ring-slate-300 hover:bg-slate-50">Contact us</Link></div>
            </>
          )}

          {a && !done && (
            <>
              <span className="grid h-12 w-12 place-items-center rounded-full bg-orange-100 text-orange-600"><ShieldAlert size={26} /></span>
              <h1 className="mt-4 text-2xl font-bold text-slate-900">Was this you?</h1>
              <p className="mt-2 leading-relaxed text-slate-600">Hello {a.name}. A wrong password was entered {a.attempts} times for your account at <strong>{a.where}</strong>, so we paused sign-in for {a.minutes} minutes.</p>
              <dl className="mt-5 divide-y divide-slate-100 rounded-xl border border-slate-200 text-[15px]">
                <div className="flex gap-3 px-4 py-3"><dt className="w-28 shrink-0 text-slate-500">Time</dt><dd className="font-medium">{time} (Pakistan time)</dd></div>
                <div className="flex gap-3 px-4 py-3"><dt className="w-28 shrink-0 text-slate-500">Device</dt><dd className="flex items-center gap-2 font-medium"><Laptop size={16} className="text-slate-400" />{a.device}</dd></div>
                {a.ip && <div className="flex gap-3 px-4 py-3"><dt className="w-28 shrink-0 text-slate-500">Network address</dt><dd className="font-medium tabular-nums">{a.ip}</dd></div>}
              </dl>
              {answer.isError && <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">{errorMessage(answer.error)}</p>}
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <button type="button" disabled={answer.isPending} onClick={() => answer.mutate('me')} className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-bold text-white hover:bg-emerald-700 disabled:opacity-60"><Check size={18} /> Yes, it was me</button>
                <button type="button" disabled={answer.isPending} onClick={() => answer.mutate('not_me')} className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 font-bold text-white hover:bg-red-700 disabled:opacity-60"><ShieldAlert size={18} /> No, it was not me</button>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-500">We will never ask for your password or a code on this page.</p>
            </>
          )}

          {done === 'me' && (
            <>
              <span className="grid h-12 w-12 place-items-center rounded-full bg-emerald-100 text-emerald-600"><ShieldCheck size={26} /></span>
              <h1 className="mt-4 text-2xl font-bold text-slate-900">Thank you. Sign-in is open again</h1>
              <p className="mt-2 leading-relaxed text-slate-600">You can sign in now. If you do not remember your password, use “Forgot password” on the sign-in page.</p>
              <Link to="/login" className="mt-6 inline-block rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-bold uppercase text-white hover:bg-orange-600">Go to sign in</Link>
            </>
          )}

          {done === 'not_me' && (
            <>
              <span className="grid h-12 w-12 place-items-center rounded-full bg-emerald-100 text-emerald-600"><ShieldCheck size={26} /></span>
              <h1 className="mt-4 text-2xl font-bold text-slate-900">We have secured your account</h1>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 leading-relaxed text-slate-600">
                <li>Every device was signed out.</li>
                <li>You will be asked to choose a new password the next time you sign in.</li>
                <li>Sign-in stays paused for 1 hour.</li>
              </ul>
              <p className="mt-3 leading-relaxed text-slate-600">If you use the same password anywhere else, change it there too. Your school’s administrator can see this in the sign-in history.</p>
              <Link to="/login" className="mt-6 inline-block rounded-lg px-5 py-2.5 text-sm font-semibold text-slate-700 ring-1 ring-slate-300 hover:bg-slate-50">Back to sign in</Link>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
