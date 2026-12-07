import { CalendarClock, Check, MapPin, Printer, X } from 'lucide-react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { useForcedLightTheme } from '@/app/providers/ThemeProvider';
import { BrandLockup } from '@/components/brand/BrandLogo';
import { Alert, Button, Field, Select, TextArea } from '@/components/ui';
import { useSiteScale } from '@/features/marketing/hooks/useSiteScale';
import { publicScholarshipService as svc } from '@/features/sponsorship/openScholarships';
import { PrintPortal, Slip, dateTime } from '@/features/sponsorship/print';
import { errorMessage } from '@/lib/errors';

/** The school's own page, opened from the email: the test date and venue, the roll number slips to print, the results, and feedback. */
export function SchoolPortalPage() {
  useSiteScale();
  useForcedLightTheme();
  const { token = '' } = useParams();
  const q = useQuery({ queryKey: ['public', 'portal', token], queryFn: () => svc.portal(token), retry: false });
  const [rating, setRating] = useState('5');
  const [comment, setComment] = useState('');
  const send = useMutation({ mutationFn: () => svc.portalFeedback(token, { rating: Number(rating) || undefined, comment }) });
  useEffect(() => { document.title = 'Your students | Skool EdTech Scholarships'; }, []);
  const p = q.data;
  const slips = p?.students.filter((s) => s.rollNo && s.sitting) ?? [];
  return (
    <div className="min-h-dvh bg-slate-50 text-slate-800">
      <header className="border-b border-slate-200 bg-white print:hidden"><div className="mx-auto flex max-w-3xl items-center px-4 py-3"><Link to="/" aria-label="Skool EdTech home"><BrandLockup size="sm" /></Link></div></header>
      <main className="mx-auto max-w-3xl space-y-5 px-4 py-8">
        {q.isLoading && <p className="text-slate-500" role="status">Loading…</p>}
        {q.isError && <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center"><h1 className="!m-0 text-2xl font-bold">This link is not valid</h1><p className="mt-2 text-slate-600">Please use the link in the latest email we sent you, or <Link to="/contact" className="font-semibold text-primary-700 underline">write to us</Link>.</p></div>}
        {p && (
          <>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 print:hidden">
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">{p.program.title}</div>
              <h1 className="!m-0 mt-1 text-2xl font-extrabold">{p.schoolName}</h1>
              <p className="mt-1 text-slate-600">Hello {p.contactName}. Here are your students’ test details{p.program.announced ? ' and the results' : ''}.</p>
              {slips.length > 0 && <Button className="mt-4" icon={Printer} onClick={() => window.print()}>Print the roll number slips ({slips.length})</Button>}
            </div>
            <ul className="space-y-3 print:hidden">
              {p.students.map((s) => (
                <li key={`${s.studentName}${s.rollNo}`} className="rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="flex flex-wrap items-center gap-2"><span className="text-lg font-bold">{s.studentName}</span><span className="text-sm text-slate-500">{s.className}{s.fatherName ? ` · s/o ${s.fatherName}` : ''}</span>
                    {s.outcome === 'selected' && <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800"><Check size={13} /> Chosen</span>}
                    {s.outcome === 'not_selected' && <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-600"><X size={13} /> Not chosen this time</span>}</div>
                  {s.rollNo ? <div className="mt-2 text-sm"><span className="text-slate-500">Roll no. </span><b className="font-mono text-base">{s.rollNo}</b></div> : <p className="mt-2 text-sm text-slate-500">A seat for this student has not been arranged yet. We will write to you.</p>}
                  {s.sitting && <div className="mt-2 space-y-0.5 text-sm text-slate-700"><div className="flex items-center gap-2"><CalendarClock size={14} className="text-orange-600" />{dateTime(s.sitting.startsAt)} (about {s.sitting.durationMinutes} minutes)</div><div className="flex items-center gap-2"><MapPin size={14} className="text-orange-600" />{s.sitting.venueName}{s.sitting.venueAddress ? `, ${s.sitting.venueAddress}` : ''}, {s.sitting.city}</div>{s.sitting.notes && <div className="text-slate-500">{s.sitting.notes}</div>}</div>}
                </li>
              ))}
            </ul>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 print:hidden">
              <h2 className="!m-0 !text-lg font-bold">Tell us how it went</h2>
              {send.isSuccess ? <p className="mt-2 text-emerald-700">{send.data.message}</p> : (
                <form className="mt-3 space-y-4" onSubmit={(e) => { e.preventDefault(); send.mutate(); }}>
                  {send.isError && <Alert>{errorMessage(send.error)}</Alert>}
                  <Field label="Your rating"><Select value={rating} onChange={(e) => setRating(e.target.value)}>{[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} ★</option>)}</Select></Field>
                  <Field label="Your feedback" required><TextArea required rows={3} maxLength={2000} value={comment} onChange={(e) => setComment(e.target.value)} /></Field>
                  <Button type="submit" loading={send.isPending}>Send feedback</Button>
                </form>
              )}
            </div>
            <PrintPortal>{slips.map((s) => <Slip key={s.rollNo} roll={s.rollNo} name={s.studentName} father={s.fatherName} className={s.className} school={p.schoolName} program={p.program.title} venue={s.sitting!.venueName} address={s.sitting!.venueAddress} city={s.sitting!.city} startsAt={s.sitting!.startsAt} minutes={s.sitting!.durationMinutes} notes={s.sitting!.notes} />)}</PrintPortal>
          </>
        )}
      </main>
    </div>
  );
}
