import { BookOpen, CircleHelp, MessageCircle, PlayCircle, Video } from 'lucide-react';
import { Link } from 'react-router';
import { FaqBrowser } from '@/features/marketing/components/Faq';
import { PageIntro } from '@/features/marketing/components/PageParts';
import { RoleGuidesSection } from '@/features/marketing/components/RoleGuidesSection';
import { SiteLayout } from '@/features/marketing/components/SiteLayout';

const CARDS = [
  { to: '/guide', icon: BookOpen, title: 'User guide', text: 'Step by step, from signing up to admissions, fees and results. Also as a PDF.' },
  { to: '/help#videos', icon: Video, title: 'Guide videos', text: 'A short video for each role: owner, teacher, accountant, parent and more.' },
  { to: '/tour', icon: PlayCircle, title: 'Watch how it works', text: 'The five-minute film: the problem every school knows, and what we do about it.' },
  { to: '/help#faq', icon: CircleHelp, title: 'Common questions', text: 'Search the answers people ask for most, or use the helper at the corner of the page.' },
];

/** Help: the user guide, the videos for each role, and the questions people ask. */
export function HelpPage() {
  return (
    <SiteLayout title="Help and guides | Skool EdTech">
      {() => (
        <>
          <PageIntro kicker="Help" title="How can we help?" text="Read the guide, watch a short video for your role, or find the answer to a common question." />
          <section className="py-12" aria-label="Where to start"><div className="mx-auto grid max-w-6xl gap-5 px-4 sm:grid-cols-2 lg:grid-cols-4 sm:px-8">
            {CARDS.map(({ to, icon: Icon, title, text }) => (
              <Link key={to} to={to} className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-white/5">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary-500/10 text-primary-700"><Icon size={20} /></span>
                <div role="heading" aria-level={3} className="mt-3 text-lg font-bold text-slate-900 group-hover:text-primary-700 dark:text-white">{title}</div>
                <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600">{text}</p>
              </Link>
            ))}
          </div></section>
          <RoleGuidesSection />
          <section id="faq" className="scroll-mt-16 py-14" aria-labelledby="faq-title"><div className="mx-auto max-w-3xl px-4 sm:px-8">
            <h2 id="faq-title" className="mb-2 text-center font-display font-semibold">Frequently asked questions</h2>
            <p className="mb-8 text-center text-slate-600">Search, or pick a subject.</p>
            <FaqBrowser />
            <p className="mt-8 flex flex-wrap items-center justify-center gap-2 text-center text-slate-600"><MessageCircle size={16} /> Did not find your answer? <Link to="/contact" className="font-semibold text-primary-700 hover:underline">Write to us</Link></p>
          </div></section>
        </>
      )}
    </SiteLayout>
  );
}
