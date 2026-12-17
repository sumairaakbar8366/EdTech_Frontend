import { Check, Send, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { Alert, Button, Field, Input, Select } from '@/components/ui';
import { COMPANY_EMAIL, COMPANY_PHONE } from '@/config/brand';
import { PageIntro } from '@/features/marketing/components/PageParts';
import { SiteLayout } from '@/features/marketing/components/SiteLayout';
import { errorMessage } from '@/lib/errors';
import { onSubmit } from '@/lib/forms';
import { api } from '@/services/api/http';

const EMPTY = { name: '', email: '', school: '', userId: '', what: 'Delete my account and my personal data', website: '' };

/**
 * Where anyone with an account asks for it to be deleted, from the website or the phone app (Google Play asks
 * for a web address like this). The request reaches our inbox as a message; we confirm who is asking, then act.
 */
export function DeleteAccountPage() {
  const [form, setForm] = useState(EMPTY);
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState<string | null>(null);
  const set = (k: keyof typeof EMPTY) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const send = async () => {
    setState('sending');
    setError(null);
    try {
      const message = `${form.what}.\nSchool: ${form.school}\nUser ID or account email: ${form.userId || form.email}\nName: ${form.name}`;
      await api('/public/contact', { method: 'POST', body: { name: form.name, email: form.email, topic: 'Delete my account or data', message, website: form.website } });
      setState('sent');
      setForm(EMPTY);
    } catch (e) {
      setState('idle');
      setError(errorMessage(e, 'Your request could not be sent. Please try again, or write to us.'));
    }
  };
  return (
    <SiteLayout title="Delete your account and data | Skool EdTech">
      {() => (
        <>
          <PageIntro kicker="Your data" title="Delete your account and data" text="You can ask us to delete your Skool EdTech account and the personal information we hold about you, from the website or the app." />
          <section className="py-10 sm:py-12" aria-label="How to delete your account"><div className="mx-auto grid max-w-5xl gap-8 px-4 sm:px-8 lg:grid-cols-[1.1fr_1fr]">
            <div className="space-y-5 text-[15px] leading-relaxed text-slate-700">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-white/5">
                <div role="heading" aria-level={2} className="text-lg font-bold text-slate-900 dark:text-white">How it works</div>
                <ol className="mt-3 list-decimal space-y-2 pl-5">
                  <li>Send the form on this page, or write to <a className="font-semibold text-primary-700 hover:underline" href={`mailto:${COMPANY_EMAIL}`}>{COMPANY_EMAIL}</a>. Tell us your name, your school, and the email or User ID of your account.</li>
                  <li>We confirm that the request comes from you. We aim to reply within 7 days.</li>
                  <li>We delete your account and your personal information, and aim to finish within 30 days.</li>
                </ol>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-white/5">
                <div role="heading" aria-level={2} className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white"><ShieldCheck size={18} className="text-primary-700" /> What is deleted, and what is kept</div>
                <ul className="mt-3 list-disc space-y-2 pl-5">
                  <li><b>Deleted:</b> your profile and contact details, photo, sign-in and linked devices. Fingerprint and face data stay on your own phone and never reach our servers.</li>
                  <li><b>May stay:</b> records that belong to your school (fees paid, attendance, results), which your school controls, and payment, security and audit records we must keep. Where possible your name is removed from them.</li>
                  <li>Students and parents can also ask the school office, and a school administrator can deactivate an account.</li>
                  <li>Removing the app from your phone does not delete your account.</li>
                </ul>
                <p className="mt-3 text-sm text-slate-500">The full details are in our <Link to="/privacy" className="font-semibold text-primary-700 hover:underline">Privacy Policy</Link>. Prefer to talk? Call {COMPANY_PHONE}.</p>
              </div>
            </div>
            <div>
              {state === 'sent' ? (
                <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6">
                  <div className="flex items-center gap-3 text-xl font-bold text-emerald-700"><span className="grid h-10 w-10 place-items-center rounded-full bg-emerald-600 text-white"><Check size={20} /></span>Request received</div>
                  <p className="mt-3 text-slate-700">We will write to the email you gave us to confirm it is you, then delete your account.</p>
                </div>
              ) : (
                <form onSubmit={onSubmit(() => void send())} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-white/10 dark:bg-white/5">
                  <Field label="Your name" required><Input required maxLength={100} autoComplete="name" value={form.name} onChange={set('name')} /></Field>
                  <Field label="Your email" required hint="We reply here"><Input required type="email" maxLength={200} autoComplete="email" value={form.email} onChange={set('email')} /></Field>
                  <Field label="School name" required><Input required maxLength={150} value={form.school} onChange={set('school')} /></Field>
                  <Field label="User ID of the account" hint="If you know it; otherwise we use your email"><Input maxLength={60} value={form.userId} onChange={set('userId')} /></Field>
                  <Field label="What should we do?"><Select value={form.what} onChange={set('what')}><option>Delete my account and my personal data</option><option>Delete my account only</option><option>Delete the data of my school (I am its owner)</option></Select></Field>
                  <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden"><label>Website<input tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} /></label></div>
                  {error && <Alert>{error}</Alert>}
                  <Button type="submit" icon={Send} loading={state === 'sending'}>Send the request</Button>
                  <p className="text-xs text-slate-500">We use these details only to deal with your request.</p>
                </form>
              )}
            </div>
          </div></section>
        </>
      )}
    </SiteLayout>
  );
}
