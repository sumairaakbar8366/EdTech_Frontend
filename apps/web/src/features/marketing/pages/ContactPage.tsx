import { Check, MapPin, Phone, Send } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { Alert, Button, Field, Input, Select, TextArea } from '@/components/ui';
import { COMPANY_ADDRESS, COMPANY_EMAIL, COMPANY_PHONE } from '@/config/brand';
import { PageIntro, SponsorBlock } from '@/features/marketing/components/PageParts';
import { SiteLayout } from '@/features/marketing/components/SiteLayout';
import { errorMessage } from '@/lib/errors';
import { onSubmit } from '@/lib/forms';
import { api } from '@/services/api/http';

const TOPICS = ['A demo or a question about the product', 'Plans and pricing', 'Registering my school', 'Security and data', 'Help with my account', 'Delete my account or data', 'Something else'];
const EMPTY = { name: '', email: '', phone: '', topic: TOPICS[0]!, message: '', website: '' };

/** Ask us anything: the message goes to our inbox, and we reply to the email given here. */
export function ContactPage() {
  const [form, setForm] = useState(EMPTY);
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState<string | null>(null);
  const set = (k: keyof typeof EMPTY) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const send = async () => {
    setState('sending');
    setError(null);
    try {
      await api('/public/contact', { method: 'POST', body: form });
      setState('sent');
      setForm(EMPTY);
    } catch (e) {
      setState('idle');
      setError(errorMessage(e, 'Your message could not be sent. Please try again, or call us.'));
    }
  };
  return (
    <SiteLayout title="Contact us | Skool EdTech">
      {() => (
        <>
          <PageIntro kicker="Contact" title="Ask us anything" text="A question about the product, your school, or how it works? Write to us and a real person will reply." />
          <section className="py-12 sm:py-14" aria-label="Contact form">
            <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-8 lg:grid-cols-[1.4fr_1fr]">
              <div>
                {state === 'sent' ? (
                  <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6">
                    <div className="flex items-center gap-3 text-xl font-bold text-emerald-700"><span className="grid h-10 w-10 place-items-center rounded-full bg-emerald-600 text-white"><Check size={20} /></span>Thank you, your message is on its way</div>
                    <p className="mt-3 text-slate-700">We have received it and will reply to the email you gave us. Need an answer sooner? Call {COMPANY_PHONE}.</p>
                    <button type="button" onClick={() => setState('idle')} className="mt-4 text-sm font-semibold text-emerald-700 hover:underline">Send another message</button>
                  </div>
                ) : (
                  <form onSubmit={onSubmit(() => void send())} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 dark:border-white/10 dark:bg-white/5">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label="Your name" required><Input required maxLength={100} autoComplete="name" value={form.name} onChange={set('name')} /></Field>
                      <Field label="Your email" required hint="We reply here"><Input required type="email" maxLength={200} autoComplete="email" value={form.email} onChange={set('email')} /></Field>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label="Phone (optional)"><Input type="tel" maxLength={20} autoComplete="tel" value={form.phone} onChange={set('phone')} placeholder="0300 1234567" /></Field>
                      <Field label="About"><Select value={form.topic} onChange={set('topic')}>{TOPICS.map((t) => <option key={t}>{t}</option>)}</Select></Field>
                    </div>
                    <Field label="Your message" required><TextArea required rows={6} minLength={10} maxLength={2000} value={form.message} onChange={set('message')} placeholder="What would you like to know?" /></Field>
                    {/* A field only a robot fills in. */}
                    <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden"><label>Website<input tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} /></label></div>
                    {error && <Alert>{error}</Alert>}
                    <div className="flex items-center justify-between gap-3"><span className="text-xs text-slate-500">We use your details only to reply to you. See our Privacy Policy.</span><Button type="submit" icon={Send} loading={state === 'sending'}>Send message</Button></div>
                  </form>
                )}
              </div>
              <aside className="space-y-4" aria-label="Other ways to reach us">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-white/5">
                  <div role="heading" aria-level={2} className="text-lg font-bold text-slate-900 dark:text-white">Prefer to talk?</div>
                  <ul className="mt-3 space-y-3 text-[15px] text-slate-700">
                    <li className="flex gap-2.5"><Phone size={18} className="mt-0.5 shrink-0 text-primary-600" /><a href={`tel:${COMPANY_PHONE.replace(/\s/g, '')}`} className="font-semibold hover:underline">{COMPANY_PHONE}</a></li>
                    {COMPANY_EMAIL && <li className="flex gap-2.5"><Send size={18} className="mt-0.5 shrink-0 text-primary-600" /><a href={`mailto:${COMPANY_EMAIL}`} className="font-semibold hover:underline">{COMPANY_EMAIL}</a></li>}
                    <li className="flex gap-2.5"><MapPin size={18} className="mt-0.5 shrink-0 text-primary-600" />{COMPANY_ADDRESS}</li>
                  </ul>
                </div>
              </aside>
            </div>
          </section>
          <p className="py-10 text-center text-[15px] text-slate-600">Looking for a quick answer? <Link to="/help#faq" className="font-semibold text-primary-700 hover:underline">Read the FAQ</Link>.</p>
          <SponsorBlock />
        </>
      )}
    </SiteLayout>
  );
}
