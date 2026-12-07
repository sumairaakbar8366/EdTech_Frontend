import { KeyRound, Link2, ScrollText, ServerCog, ShieldCheck, UserCheck } from 'lucide-react';
import { Link } from 'react-router';
import { PageIntro, SponsorBlock } from '@/features/marketing/components/PageParts';
import { SecuritySection } from '@/features/marketing/components/SecuritySection';
import { SiteLayout } from '@/features/marketing/components/SiteLayout';

const PILLARS = [
  { icon: ShieldCheck, title: 'Schools kept apart by the database', text: 'Every record carries its school, and the database only returns a school’s own rows. The rule is enforced below the application, so it holds even if the software has a bug. The platform owner can open a school only in a marked, recorded support session.' },
  { icon: ServerCog, title: 'Our own servers', text: 'The service runs on servers that we own and operate ourselves, in a data center under our control.' },
  { icon: KeyRound, title: 'Careful sign-in', text: 'Passwords are stored with Argon2, a modern scrambling method, and are never readable. The owner console needs a one-time email code. Repeated guessing is slowed down, failed attempts and new devices are flagged, and sessions are short and rotate.' },
  { icon: Link2, title: 'Encrypted connections', text: 'Everything is served over HTTPS, with browser protections against insecure access, framing and content from other sites.' },
  { icon: ScrollText, title: 'A record of every change', text: 'The audit log and the activity monitor say who changed what and when, flag the risky actions, and show failed sign-ins and new devices.' },
  { icon: UserCheck, title: 'The right person, the right place', text: 'Staff attendance needs the teacher’s own approved phone and their fingerprint or face, checked on the phone, and the school’s location. A fingerprint never leaves the phone. Roles limit what each person can see.' },
];

/** How the system keeps a school safe: a 3D walk-through, and the same points in writing. */
export function SecurityPage() {
  return (
    <SiteLayout title="Security | Skool EdTech">
      {() => (
        <>
          <PageIntro kicker="Security" title="Your school’s data stays yours" text="Your safety is our priority" />
          <SecuritySection full />
          <section className="py-14 sm:py-16" aria-label="Security in detail">
            <div className="mx-auto max-w-6xl px-4 sm:px-8">
              <h2 className="mb-8 text-center font-display font-semibold">The details</h2>
              <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {PILLARS.map(({ icon: Icon, title, text }) => (
                  <li key={title} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-white/5">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary-500/10 text-primary-700"><Icon size={20} /></span>
                    <div role="heading" aria-level={3} className="mt-3 text-lg font-bold text-slate-900 dark:text-white">{title}</div>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600">{text}</p>
                  </li>
                ))}
              </ul>
              <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-slate-500">Questions from your IT team or your board? <Link to="/contact" className="font-semibold text-primary-700 hover:underline">Ask us</Link>. We are happy to explain.</p>
            </div>
          </section>
          <SponsorBlock />
        </>
      )}
    </SiteLayout>
  );
}
