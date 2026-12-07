import { CalendarDays, ClipboardCheck, GraduationCap, HandHeart, Medal, School } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router';
import { PageIntro } from '@/features/marketing/components/PageParts';
import { SiteLayout } from '@/features/marketing/components/SiteLayout';
import { SponsorWall } from '@/features/marketing/components/SponsorWall';
import { pkr } from '@/features/sponsorship/sponsorship';
import { publicScholarshipService, type PublicProgram } from '@/features/sponsorship/openScholarships';
import { formatDate } from '@/lib/format';

const STEPS = [
  { icon: School, title: 'The school applies', text: 'A school administrator opens the program, verifies their email and WhatsApp number, and puts forward their best students. Any school can apply, registered with us or not.' },
  { icon: ClipboardCheck, title: 'Screening test', text: 'We invite the students to a screening test. Our team may come to the school, or we will name a place nearby. Every student gets a slip with the date and venue.' },
  { icon: Medal, title: 'Scholarships awarded', text: 'The sponsor’s scholarships go to the students who do best, and we tell the school. Everything is kept on record for the school and the sponsor.' },
];

function ProgramCard({ p }: { p: PublicProgram }) {
  return (
    <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="!m-0 !text-xl !font-bold">{p.title}</h3>
        <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold ${p.open ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'}`}>{p.open ? 'Open' : 'Closed'}</span>
      </div>
      {p.sponsor && <p className="mt-1 flex items-center gap-2 text-sm text-slate-500">{p.sponsor.hasLogo && <img src={publicScholarshipService.logoUrl(p.sponsor.id)} alt="" className="h-5 w-auto" />}Sponsored by <b className="text-slate-700">{p.sponsor.name}</b></p>}
      {p.description && <p className="mt-3 line-clamp-4 leading-relaxed text-slate-600">{p.description}</p>}
      <dl className="mt-4 grid gap-2 text-sm text-slate-600">
        {p.awardAmount !== null && <div className="flex items-center gap-2"><HandHeart size={15} className="text-orange-600" /><span>{pkr(p.awardAmount, p.currency)} for each student</span></div>}
        <div className="flex items-center gap-2"><GraduationCap size={15} className="text-orange-600" /><span>{p.targetLevels.length ? `Class ${p.targetLevels.join(', ')}` : 'Every class'}{p.slots ? ` · ${p.slots} scholarships` : ''}</span></div>
        {p.deadline && <div className="flex items-center gap-2"><CalendarDays size={15} className="text-orange-600" /><span>Apply by {formatDate(p.deadline)}</span></div>}
      </dl>
      <div className="mt-5 pt-1">
        {p.open ? <Link to={`/scholarships/${p.id}`} className="inline-flex rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-bold uppercase text-white hover:bg-orange-600">Apply for your school</Link> : <Link to={`/scholarships/${p.id}`} className="inline-flex rounded-lg px-5 py-2.5 text-sm font-semibold text-slate-700 ring-1 ring-slate-300 hover:bg-slate-50">Read the details</Link>}
      </div>
    </article>
  );
}

/** The public Scholarships page: what is open, how it works, who pays for it. */
export function ScholarshipsPublicPage() {
  const q = useQuery({ queryKey: ['public', 'scholarships'], queryFn: publicScholarshipService.list, staleTime: 60_000 });
  const open = q.data?.filter((p) => p.open) ?? [];
  const closed = q.data?.filter((p) => !p.open) ?? [];
  return (
    <SiteLayout title="Scholarships for school students | Skool EdTech">
      {() => (
        <>
          <PageIntro kicker="Scholarships" title="Good students should not stop for lack of fees" text="Schools across Pakistan can put forward their best students for sponsored scholarships. Applying takes a few minutes, and it is free." />
          <section className="py-12 sm:py-14" aria-label="How it works"><div className="mx-auto grid max-w-6xl gap-5 px-4 sm:grid-cols-3 sm:px-8">
            {STEPS.map(({ icon: Icon, title, text }, i) => (
              <div key={title} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-white/5"><span className="grid h-10 w-10 place-items-center rounded-xl bg-primary-500/10 text-primary-700"><Icon size={20} /></span><div role="heading" aria-level={3} className="mt-3 text-lg font-bold text-slate-900 dark:text-white">{i + 1}. {title}</div><p className="mt-1.5 text-[15px] leading-relaxed text-slate-600">{text}</p></div>
            ))}
          </div></section>
          <section id="programs" className="pb-14" aria-label="Programs"><div className="mx-auto max-w-6xl px-4 sm:px-8">
            <h2 className="mb-6 text-center font-display font-semibold">Open for applications</h2>
            {q.isLoading ? <p className="text-center text-slate-500" role="status">Loading…</p> : open.length === 0 ? <p className="mx-auto max-w-xl rounded-2xl border border-dashed border-slate-300 p-8 text-center text-slate-600">No program is open right now. New ones are announced here, so please visit again, or <Link to="/contact" className="font-semibold text-primary-700 hover:underline">write to us</Link> to hear first.</p> : <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{open.map((p) => <ProgramCard key={p.id} p={p} />)}</div>}
            {closed.length > 0 && <><h2 className="mb-6 mt-12 text-center font-display font-semibold">Earlier programs</h2><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{closed.map((p) => <ProgramCard key={p.id} p={p} />)}</div></>}
          </div></section>
          <SponsorWall />
          <section className="pb-16" aria-label="Become a sponsor"><div className="mx-auto max-w-3xl rounded-2xl bg-slate-900 p-8 text-center sm:p-10" style={{ backgroundColor: '#14213d' }}>
            <h2 className="!m-0 font-display font-semibold" style={{ color: '#f8fafc' }}>Want to sponsor a scholarship?</h2>
            <p className="mx-auto mt-3 max-w-xl leading-relaxed" style={{ color: '#cbd5e1' }}>Fund a scholarship, a course, books or devices. Your name and logo appear here, larger the more you give, and you get a report of the schools and students you reached.</p>
            <Link to="/contact" className="mt-6 inline-flex rounded-lg bg-orange-500 px-6 py-3 text-sm font-bold uppercase text-white hover:bg-orange-600">Talk to us</Link>
          </div></section>
        </>
      )}
    </SiteLayout>
  );
}
