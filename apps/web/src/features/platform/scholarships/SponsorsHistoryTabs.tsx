import { Award, FileBarChart, Gift, HandCoins, History, ImagePlus, Link2, MessageSquare, Plus, RefreshCw, Star, Trash2 } from 'lucide-react';
import { useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Alert, Badge, Button, Card, DataTable, EmptyState, Field, IconButton, Input, Modal, Select, Spinner, TextArea, type Column, type Tone } from '@/components/ui';
import { ImpactReportView } from '@/features/sponsorship/ImpactReportView';
import { openScholarshipService as svc, publicScholarshipService, TIER_LABEL, type Feedback, type Gift as GiftRow, type LedgerSponsor, type ProgramHistory, type SchoolHistory, type SponsorHistory, type TierKey } from '@/features/sponsorship/openScholarships';
import { pkr, sponsorshipService } from '@/features/sponsorship/sponsorship';
import { formatDate } from '@/lib/format';
import { useAction } from '@/lib/hooks/useAction';
import { errorMessage } from '@/lib/errors';
import { onSubmit } from '@/lib/forms';

const ALL = [['sponsorship']] as const;
const TIER_TONE: Record<TierKey, Tone> = { platinum: 'fuchsia', gold: 'amber', silver: 'slate', supporter: 'sky' };
const today = () => new Date().toISOString().slice(0, 10);
const stars = (r: number | null) => (r === null ? '–' : `${r.toFixed(1)} ★`);

/** The report a sponsor can be sent: what their money did, with a private link they open without an account. */
function ReportModal({ sponsor, onClose }: { sponsor: LedgerSponsor; onClose: () => void }) {
  const q = useQuery({ queryKey: ['sponsorship', 'report', sponsor.id], queryFn: () => svc.report(sponsor.id) });
  const [link, setLink] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const make = useAction((rotate: boolean) => svc.reportLink(sponsor.id, rotate), { onDone: () => undefined });
  const get = (rotate: boolean) => { setError(null); setCopied(false); make.mutate(rotate, { onSuccess: (r) => setLink(r.url), onError: (e) => setError(errorMessage(e)) }); };
  const copy = async () => { if (!link) return; try { await navigator.clipboard.writeText(link); setCopied(true); } catch { /* the link is on screen */ } };
  return (
    <Modal open size="xl" title={`Impact report: ${sponsor.name}`} onClose={onClose} footer={<Button variant="secondary" onClick={onClose}>Close</Button>}>
      <div className="space-y-4">
        {error && <Alert>{error}</Alert>}
        <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 p-3 dark:border-white/10">
          {link ? <><code className="min-w-0 flex-1 break-all text-xs">{link}</code><Button variant="secondary" icon={Link2} onClick={copy}>{copied ? 'Copied' : 'Copy'}</Button><Button variant="ghost" icon={RefreshCw} onClick={() => get(true)}>New link (stops the old one)</Button></> : <><span className="flex-1 text-sm text-slate-600 dark:text-slate-300">Give the sponsor a private link to this report. They can print it or save it as a PDF.</span><Button icon={Link2} loading={make.isPending} onClick={() => get(false)}>Get the private link</Button></>}
        </div>
        {q.isLoading ? <Spinner /> : q.data && <div className="rounded-xl bg-slate-50 p-4 sm:p-6"><ImpactReportView r={q.data} /></div>}
      </div>
    </Modal>
  );
}

function GiftModal({ sponsor, onClose }: { sponsor: LedgerSponsor; onClose: () => void }) {
  const programs = useQuery({ queryKey: ['sponsorship', 'programs'], queryFn: sponsorshipService.programs });
  const history = useQuery({ queryKey: ['sponsorship', 'gifts', sponsor.id], queryFn: () => svc.gifts(sponsor.id) });
  const [f, setF] = useState({ kind: 'cash' as 'cash' | 'in_kind', amount: '', description: '', programId: '', contributedOn: today() });
  const [error, setError] = useState<string | null>(null);
  const add = useAction(() => svc.addGift(sponsor.id, { kind: f.kind, amount: Number(f.amount), description: f.description || undefined, programId: f.programId || null, contributedOn: f.contributedOn }), { success: 'Gift recorded', invalidate: [...ALL], onDone: () => setF({ ...f, amount: '', description: '' }) });
  const remove = useAction((id: string) => svc.removeGift(id), { success: 'Removed', invalidate: [...ALL] });
  return (
    <Modal open size="lg" title={`Gifts from ${sponsor.name}`} onClose={onClose} footer={<Button variant="secondary" onClick={onClose}>Close</Button>}>
      <div className="space-y-5">
        <form className="grid gap-3 rounded-xl border border-slate-200 p-4 sm:grid-cols-2 dark:border-white/10" onSubmit={onSubmit(() => { setError(null); add.mutate(undefined, { onError: (e) => setError(errorMessage(e)) }); })}>
          {error && <div className="sm:col-span-2"><Alert>{error}</Alert></div>}
          <Field label="Kind of gift"><Select value={f.kind} onChange={(e) => setF({ ...f, kind: e.target.value as 'cash' | 'in_kind' })}><option value="cash">Money</option><option value="in_kind">In kind (a course, books, laptops…)</option></Select></Field>
          <Field label={f.kind === 'cash' ? 'Amount (PKR)' : 'Value (PKR)'} hint={f.kind === 'in_kind' ? 'What the sponsor puts it at. It counts towards their tier.' : undefined} required><Input type="number" min={0} required value={f.amount} onChange={(e) => setF({ ...f, amount: e.target.value })} /></Field>
          {f.kind === 'in_kind' && <div className="sm:col-span-2"><Field label="What is it?" required><Input required maxLength={300} placeholder="AI course for 50 students" value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} /></Field></div>}
          <Field label="For which program (optional)"><Select value={f.programId} onChange={(e) => setF({ ...f, programId: e.target.value })}><option value="">General support</option>{programs.data?.map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}</Select></Field>
          <Field label="Date"><Input type="date" required value={f.contributedOn} onChange={(e) => setF({ ...f, contributedOn: e.target.value })} /></Field>
          <div className="sm:col-span-2"><Button type="submit" icon={Plus} loading={add.isPending}>Record the gift</Button></div>
        </form>
        {history.isLoading ? <Spinner /> : history.data?.length === 0 ? <p className="text-sm text-slate-500">No gifts recorded yet.</p> : (
          <ul className="divide-y divide-slate-200/70 rounded-lg border border-slate-200/70 dark:divide-white/5 dark:border-white/10">
            {history.data?.map((g: GiftRow) => <li key={g.id} className="flex items-center gap-3 px-4 py-2.5 text-sm"><div className="min-w-0 flex-1"><div className="font-semibold">{pkr(g.amount)} <span className="font-normal text-slate-500">· {g.kind === 'cash' ? 'money' : g.description}</span></div><div className="text-xs text-slate-500">{formatDate(g.contributedOn)}{g.program ? ` · ${g.program.title}` : ''}</div></div><IconButton icon={Trash2} label="Remove this gift" tone="danger" onClick={() => remove.mutate(g.id)} /></li>)}
          </ul>
        )}
      </div>
    </Modal>
  );
}

/** Sponsors with what each has given, the tier it earns (the bigger the gift, the bigger the place on the public wall), and the logo. */
export function SponsorLedger({ onEdit, onNew }: { onEdit: (s: LedgerSponsor) => void; onNew: () => void }) {
  const q = useQuery({ queryKey: ['sponsorship', 'ledger'], queryFn: svc.ledger });
  const tiers = useQuery({ queryKey: ['sponsorship', 'tiers'], queryFn: svc.tiers });
  const [gifts, setGifts] = useState<LedgerSponsor | null>(null);
  const [reporting, setReporting] = useState<LedgerSponsor | null>(null);
  const [error, setError] = useState<string | null>(null);
  const file = useRef<HTMLInputElement>(null);
  const [logoFor, setLogoFor] = useState<string | null>(null);
  const setLogo = useAction((v: { id: string; file: File }) => svc.setLogo(v.id, v.file), { success: 'Logo saved', invalidate: [...ALL] });
  const cols: Column<LedgerSponsor>[] = [
    { header: 'Sponsor', cell: (s) => <div className="flex items-center gap-3">{s.hasLogo ? <img src={publicScholarshipService.logoUrl(s.id)} alt="" className="h-9 w-9 rounded-lg bg-white object-contain ring-1 ring-slate-200" /> : <span className="grid h-9 w-9 place-items-center rounded-lg bg-slate-500/10 text-xs font-bold text-slate-500">{s.name.slice(0, 2).toUpperCase()}</span>}<div><div className="font-semibold text-slate-900 dark:text-white">{s.name}</div><div className="text-xs text-slate-500">{s.tagline ?? s.kind}{!s.showOnSite ? ' · hidden from the site' : ''}</div></div></div> },
    { header: 'Tier', cell: (s) => s.tier ? <Badge tone={TIER_TONE[s.tier]}>{TIER_LABEL[s.tier]}</Badge> : <span className="text-xs text-slate-400">no gift yet</span> },
    { header: 'Given', align: 'right', cell: (s) => <b>{pkr(s.total)}</b> },
    { header: 'Gifts', align: 'right', cell: (s) => s.gifts },
    { header: 'Programs', align: 'right', cell: (s) => s.programs },
    { header: '', align: 'right', cell: (s) => <div className="flex justify-end gap-1"><Button variant="ghost" icon={Gift} onClick={() => setGifts(s)}>Gifts</Button><Button variant="ghost" icon={FileBarChart} onClick={() => setReporting(s)}>Report</Button><Button variant="ghost" icon={ImagePlus} onClick={() => { setLogoFor(s.id); file.current?.click(); }}>Logo</Button><Button variant="ghost" onClick={() => onEdit(s)}>Edit</Button></div> },
  ];
  return (
    <Card title="Sponsors and their gifts" icon={HandCoins} tone="amber" padded={false} actions={<Button icon={Plus} onClick={onNew}>Add sponsor</Button>}>
      <input ref={file} type="file" accept="image/png,image/jpeg" className="sr-only" aria-label="Logo file" onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ''; if (f && logoFor) { setError(null); setLogo.mutate({ id: logoFor, file: f }, { onError: (er) => setError(errorMessage(er)) }); } }} />
      {tiers.data && <p className="border-b border-slate-200/70 px-5 py-3 text-sm text-slate-600 dark:border-white/5 dark:text-slate-300">The more a sponsor gives, the higher the tier and the bigger its logo on the public wall: {tiers.data.map((t) => `${t.label} from ${pkr(t.from)}`).join(' · ')}.</p>}
      {error && <div className="p-4"><Alert>{error}</Alert></div>}
      {q.isLoading ? <div className="p-5"><Spinner /></div> : q.data?.length === 0 ? <EmptyState icon={HandCoins} title="No sponsors yet" tone="amber">Add the companies and people who fund scholarships, then record what each gave.</EmptyState> : <DataTable columns={cols} rows={q.data ?? []} rowKey={(s) => s.id} searchText={(s) => [s.name, s.kind]} />}
      {gifts && <GiftModal sponsor={gifts} onClose={() => setGifts(null)} />}
      {reporting && <ReportModal sponsor={reporting} onClose={() => setReporting(null)} />}
    </Card>
  );
}

function FeedbackModal({ onClose }: { onClose: () => void }) {
  const programs = useQuery({ queryKey: ['sponsorship', 'programs'], queryFn: sponsorshipService.programs });
  const [f, setF] = useState({ programId: '', fromKind: 'school' as Feedback['fromKind'], fromName: '', rating: '5', comment: '' });
  const save = useAction(() => svc.addFeedback({ programId: f.programId || undefined, fromKind: f.fromKind, fromName: f.fromName || undefined, rating: f.rating ? Number(f.rating) : undefined, comment: f.comment }), { success: 'Feedback saved', invalidate: [...ALL], onDone: onClose });
  return (
    <Modal open title="Record feedback" onClose={onClose} footer={<><Button variant="secondary" onClick={onClose}>Cancel</Button><Button type="submit" form="feedback-form" loading={save.isPending}>Save</Button></>}>
      <form id="feedback-form" className="grid gap-4 sm:grid-cols-2" onSubmit={onSubmit(() => save.mutate(undefined))}>
        <Field label="Program"><Select value={f.programId} onChange={(e) => setF({ ...f, programId: e.target.value })}><option value="">General</option>{programs.data?.map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}</Select></Field>
        <Field label="From"><Select value={f.fromKind} onChange={(e) => setF({ ...f, fromKind: e.target.value as Feedback['fromKind'] })}><option value="school">A school</option><option value="student">A student or parent</option><option value="sponsor">A sponsor</option><option value="team">Our team</option></Select></Field>
        <Field label="Name (optional)"><Input value={f.fromName} maxLength={150} onChange={(e) => setF({ ...f, fromName: e.target.value })} /></Field>
        <Field label="Rating"><Select value={f.rating} onChange={(e) => setF({ ...f, rating: e.target.value })}><option value="">No rating</option>{[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} ★</option>)}</Select></Field>
        <div className="sm:col-span-2"><Field label="What was said" required><TextArea required rows={4} maxLength={2000} value={f.comment} onChange={(e) => setF({ ...f, comment: e.target.value })} /></Field></div>
      </form>
    </Modal>
  );
}

/** The record over the years: per program, per sponsor, per school, and what people said. */
export function HistoryTab() {
  const programs = useQuery({ queryKey: ['sponsorship', 'history', 'programs'], queryFn: svc.historyPrograms });
  const sponsors = useQuery({ queryKey: ['sponsorship', 'history', 'sponsors'], queryFn: svc.historySponsors });
  const schools = useQuery({ queryKey: ['sponsorship', 'history', 'schools'], queryFn: svc.historySchools });
  const feedback = useQuery({ queryKey: ['sponsorship', 'feedback'], queryFn: svc.feedback });
  const [adding, setAdding] = useState(false);
  const removeFb = useAction((id: string) => svc.removeFeedback(id), { success: 'Removed', invalidate: [...ALL] });
  const pCols: Column<ProgramHistory>[] = [
    { header: 'Program', cell: (p) => <div><div className="font-semibold text-slate-900 dark:text-white">{p.title}</div><div className="text-xs text-slate-500">{p.sponsor ?? 'Our own funds'} · {p.period ?? formatDate(p.createdAt)}</div></div> },
    { header: 'Status', cell: (p) => <Badge tone={p.status === 'live' ? 'emerald' : p.status === 'recruiting' ? 'amber' : p.status === 'closed' ? 'rose' : 'slate'}>{p.status}</Badge> },
    { header: 'Schools', align: 'right', cell: (p) => `${p.schoolsApplied} (${p.schoolsAccepted} accepted)` },
    { header: 'Students', align: 'right', cell: (p) => `${p.studentsApplied} (${p.studentsSelected} selected)` },
    { header: 'Won', align: 'right', cell: (p) => p.winners },
    { header: 'Given', align: 'right', cell: (p) => pkr(p.given) },
    { header: 'Paid out', align: 'right', cell: (p) => pkr(p.disbursed) },
    { header: 'Feedback', align: 'right', cell: (p) => `${stars(p.rating)}${p.feedbackCount ? ` (${p.feedbackCount})` : ''}` },
  ];
  const sCols: Column<SponsorHistory>[] = [
    { header: 'Sponsor', cell: (s) => <span className="font-semibold text-slate-900 dark:text-white">{s.name}</span> },
    { header: 'Total given', align: 'right', cell: (s) => <b>{pkr(s.total)}</b> },
    { header: 'Gifts', align: 'right', cell: (s) => s.gifts },
    { header: 'Last gift', cell: (s) => (s.lastGift ? formatDate(s.lastGift) : '–') },
    { header: 'Programs', align: 'right', cell: (s) => s.programs },
    { header: 'Schools reached', align: 'right', cell: (s) => s.schools },
    { header: 'Students', align: 'right', cell: (s) => s.students },
    { header: 'Won', align: 'right', cell: (s) => s.winners },
    { header: 'Feedback', align: 'right', cell: (s) => stars(s.rating) },
  ];
  const cCols: Column<SchoolHistory>[] = [
    { header: 'School', cell: (s) => <div><div className="font-semibold text-slate-900 dark:text-white">{s.schoolName}</div><div className="text-xs text-slate-500">{s.city}, {s.province}</div></div> },
    { header: 'Applications', align: 'right', cell: (s) => s.applications },
    { header: 'Students put forward', align: 'right', cell: (s) => s.students },
    { header: 'Won', align: 'right', cell: (s) => s.won },
    { header: 'Last applied', cell: (s) => formatDate(s.lastApplied) },
  ];
  return (
    <div className="space-y-5">
      <Card title="Programs over the years" icon={History} tone="emerald" padded={false}>{programs.isLoading ? <div className="p-5"><Spinner /></div> : programs.data?.length === 0 ? <EmptyState icon={Award} title="No programs yet" tone="emerald">Every program you run is kept here with its numbers.</EmptyState> : <DataTable columns={pCols} rows={programs.data ?? []} rowKey={(p) => p.id} />}</Card>
      <Card title="What each sponsor has done" icon={HandCoins} tone="amber" padded={false}>{sponsors.isLoading ? <div className="p-5"><Spinner /></div> : <DataTable columns={sCols} rows={sponsors.data ?? []} rowKey={(s) => s.id} />}</Card>
      <Card title="Schools that applied" icon={Award} tone="sky" padded={false}>{schools.isLoading ? <div className="p-5"><Spinner /></div> : schools.data?.length === 0 ? <EmptyState icon={Award} title="No school has applied yet" tone="sky">Schools that apply from the public page are listed here, with how many of their children won.</EmptyState> : <DataTable columns={cCols} rows={schools.data ?? []} rowKey={(s) => `${s.schoolName}|${s.city}`} searchText={(s) => [s.schoolName, s.city, s.province]} />}</Card>
      <Card title="Feedback" icon={MessageSquare} tone="teal" padded={false} actions={<Button icon={Plus} onClick={() => setAdding(true)}>Record feedback</Button>}>
        {feedback.data?.length === 0 ? <EmptyState icon={Star} title="No feedback yet" tone="teal">Record what schools, students, sponsors and your own team say after each program.</EmptyState> : (
          <ul className="divide-y divide-slate-200/70 dark:divide-white/5">{feedback.data?.map((f) => <li key={f.id} className="flex items-start gap-3 px-5 py-3"><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2 text-sm"><Badge tone="slate">{f.fromKind}</Badge><span className="font-semibold">{f.fromName ?? ''}</span>{f.rating && <span className="text-amber-600">{'★'.repeat(f.rating)}</span>}<span className="text-xs text-slate-500">{f.program?.title ?? 'General'} · {formatDate(f.createdAt)}</span></div><p className="mt-1 text-sm text-slate-700 dark:text-slate-200">{f.comment}</p></div><IconButton icon={Trash2} label="Remove feedback" tone="danger" onClick={() => removeFb.mutate(f.id)} /></li>)}</ul>
        )}
      </Card>
      {adding && <FeedbackModal onClose={() => setAdding(false)} />}
    </div>
  );
}
