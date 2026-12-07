import { Award, CalendarClock, Check, ClipboardList, MailCheck, MapPin, Medal, Pencil, Plus, Printer, Save, Trash2, Users, Wand2 } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Alert, Badge, Button, Card, DataTable, EmptyState, Field, IconButton, Input, Modal, Select, Spinner, TextArea, type Column, type Tone } from '@/components/ui';
import { openScholarshipService as svc, type MeritRow, type RosterRow, type SessionInput, type TestSession } from '@/features/sponsorship/openScholarships';
import { sponsorshipService } from '@/features/sponsorship/sponsorship';
import { Certificate, dateTime, PrintPortal } from '@/features/sponsorship/print';
import { useAction } from '@/lib/hooks/useAction';
import { errorMessage } from '@/lib/errors';
import { onSubmit } from '@/lib/forms';

const PROVINCES = ['Punjab', 'Sindh', 'Khyber Pakhtunkhwa', 'Balochistan', 'Islamabad Capital Territory', 'Gilgit-Baltistan', 'Azad Jammu & Kashmir'];
const STATUS_TONE: Record<TestSession['status'], Tone> = { planned: 'slate', confirmed: 'sky', done: 'emerald', cancelled: 'rose' };
const K = (name: string, ...rest: unknown[]) => ['sponsorship', 'screening', name, ...rest] as const;
const ALL = [['sponsorship']] as const;

/** ISO → the value a datetime-local box wants (the browser's own time). */
const toLocalInput = (iso: string) => { const d = new Date(iso); const p = (n: number) => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`; };

function SessionModal({ programId, session, onClose }: { programId: string; session: TestSession | null; onClose: () => void }) {
  const apps = useQuery({ queryKey: ['sponsorship', 'open', 'applications', programId, 'approved'], queryFn: () => svc.applications({ programId, status: 'approved' }) });
  const [f, setF] = useState({ mode: session?.mode ?? 'centre', title: session?.title ?? '', province: session?.province ?? 'Punjab', city: session?.city ?? '', venueName: session?.venueName ?? '', venueAddress: session?.venueAddress ?? '', applicationId: session?.applicationId ?? '', startsAt: session ? toLocalInput(session.startsAt) : '', durationMinutes: String(session?.durationMinutes ?? 90), capacity: session?.capacity ? String(session.capacity) : '', notes: session?.notes ?? '' });
  const [error, setError] = useState<string | null>(null);
  const body = (): SessionInput => ({ mode: f.mode, title: f.title, province: f.province, city: f.city, venueName: f.venueName, venueAddress: f.venueAddress || undefined, applicationId: f.mode === 'school_visit' ? f.applicationId || null : null, startsAt: new Date(f.startsAt).toISOString(), durationMinutes: Number(f.durationMinutes) || 90, capacity: f.capacity ? Number(f.capacity) : null, notes: f.notes || undefined });
  const save = useAction(() => (session ? svc.updateSession(session.id, body()) : svc.createSession(programId, body())), { success: 'Sitting saved', invalidate: [...ALL], onDone: onClose });
  const pickSchool = (id: string) => { const a = apps.data?.find((x) => x.id === id); setF((x) => ({ ...x, applicationId: id, ...(a ? { city: a.city, province: a.province, venueName: x.venueName || a.schoolName, title: x.title || `Visit to ${a.schoolName}` } : {}) })); };
  return (
    <Modal open size="lg" title={session ? 'Edit sitting' : 'Add a sitting of the test'} onClose={onClose} footer={<><Button variant="secondary" onClick={onClose}>Cancel</Button><Button type="submit" form="sitting-form" loading={save.isPending}>Save</Button></>}>
      <form id="sitting-form" className="grid gap-4 sm:grid-cols-2" onSubmit={onSubmit(() => { setError(null); save.mutate(undefined, { onError: (e) => setError(errorMessage(e)) }); })}>
        {error && <div className="sm:col-span-2"><Alert>{error}</Alert></div>}
        <div className="flex gap-2 sm:col-span-2" role="radiogroup" aria-label="Where it is held">
          {([['centre', 'At a venue', 'A hall or school we choose for a city. Students come to it.'], ['school_visit', 'Our team visits a school', 'We go to that school and the students sit it there.']] as const).map(([k, l, h]) => <button key={k} type="button" role="radio" aria-checked={f.mode === k} onClick={() => setF({ ...f, mode: k })} className={`flex-1 rounded-xl p-3 text-left ring-1 transition ${f.mode === k ? 'bg-primary-500/10 ring-primary-400' : 'ring-slate-200 hover:bg-slate-500/5 dark:ring-white/10'}`}><div className="font-bold">{l}</div><div className="text-xs text-slate-500">{h}</div></button>)}
        </div>
        {f.mode === 'school_visit' && <div className="sm:col-span-2"><Field label="School to visit" required hint="Only schools whose application you accepted"><Select required value={f.applicationId} onChange={(e) => pickSchool(e.target.value)}><option value="">Choose…</option>{apps.data?.map((a) => <option key={a.id} value={a.id}>{a.schoolName} ({a.city}, {a.studentCount} students)</option>)}</Select></Field></div>}
        <div className="sm:col-span-2"><Field label="Name of this sitting" required><Input required maxLength={150} placeholder="Lahore sitting, Saturday morning" value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} /></Field></div>
        <Field label="Province" required><Select value={f.province} onChange={(e) => setF({ ...f, province: e.target.value })}>{PROVINCES.map((p) => <option key={p}>{p}</option>)}</Select></Field>
        <Field label="City" required hint="Students are seated in the sitting of their own city"><Input required maxLength={80} value={f.city} onChange={(e) => setF({ ...f, city: e.target.value })} /></Field>
        <Field label="Venue" required><Input required maxLength={150} placeholder="Government College Hall" value={f.venueName} onChange={(e) => setF({ ...f, venueName: e.target.value })} /></Field>
        <Field label="Venue address"><Input maxLength={300} value={f.venueAddress} onChange={(e) => setF({ ...f, venueAddress: e.target.value })} /></Field>
        <Field label="Date and time" required><Input type="datetime-local" required value={f.startsAt} onChange={(e) => setF({ ...f, startsAt: e.target.value })} /></Field>
        <Field label="Length (minutes)"><Input type="number" min={10} max={600} value={f.durationMinutes} onChange={(e) => setF({ ...f, durationMinutes: e.target.value })} /></Field>
        <Field label="Seats" hint="Leave empty for no limit"><Input type="number" min={1} value={f.capacity} onChange={(e) => setF({ ...f, capacity: e.target.value })} /></Field>
        <div className="sm:col-span-2"><Field label="Note for the schools (optional)" hint="Added to the invitation"><TextArea rows={2} maxLength={1000} value={f.notes} onChange={(e) => setF({ ...f, notes: e.target.value })} /></Field></div>
      </form>
    </Modal>
  );
}

/** The children at one sitting: seat more, mark who came and their marks, print the attendance sheet. */
function RosterModal({ id, onClose }: { id: string; onClose: () => void }) {
  const q = useQuery({ queryKey: K('roster', id), queryFn: () => svc.roster(id) });
  const free = useQuery({ queryKey: K('candidates', id), queryFn: () => svc.seatCandidates(id) });
  const [marks, setMarks] = useState<Record<string, { attended: boolean; score: string }>>({});
  const [adding, setAdding] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => { if (q.data) setMarks(Object.fromEntries(q.data.rows.map((r) => [r.id, { attended: r.attended ?? false, score: r.score === null ? '' : String(r.score) }]))); }, [q.data]);
  const refresh = [...ALL];
  const save = useAction(() => svc.saveScores(id, (q.data?.rows ?? []).filter((r) => marks[r.id] && (marks[r.id]!.attended || r.attended !== null)).map((r) => ({ applicantId: r.id, attended: marks[r.id]!.attended, score: marks[r.id]!.attended ? marks[r.id]!.score : null }))), { success: 'Marks saved', invalidate: refresh });
  const assign = useAction(() => svc.assign(id, adding), { success: 'Seated', invalidate: refresh, onDone: () => setAdding([]) });
  const unseat = useAction((rid: string) => svc.unassign(id, [rid]), { success: 'Seat removed', invalidate: refresh });
  const invite = useAction(() => svc.invite(id), { success: 'Invitations sent', invalidate: refresh });
  const done = useAction(() => svc.completeSession(id), { success: 'Marked as done', invalidate: refresh });
  const s = q.data?.session;
  const total = q.data?.totalMarks ?? 100;
  const cols: Column<RosterRow>[] = [
    { header: 'Roll no.', cell: (r) => <span className="font-mono font-semibold">{r.rollNo}</span> },
    { header: 'Student', cell: (r) => <div><div className="font-semibold">{r.studentName}</div><div className="text-xs text-slate-500">{r.className}{r.fatherName ? ` · s/o ${r.fatherName}` : ''}</div></div> },
    { header: 'School', cell: (r) => r.application.schoolName },
    { header: 'Came', cell: (r) => <input type="checkbox" aria-label={`${r.studentName} attended`} className="h-4 w-4" checked={marks[r.id]?.attended ?? false} onChange={(e) => setMarks((m) => ({ ...m, [r.id]: { attended: e.target.checked, score: e.target.checked ? m[r.id]?.score ?? '' : '' } }))} /> },
    { header: `Marks (of ${total})`, cell: (r) => <Input className="w-24" type="number" min={0} max={total} step="0.5" aria-label={`${r.studentName} marks`} disabled={!marks[r.id]?.attended} value={marks[r.id]?.score ?? ''} onChange={(e) => setMarks((m) => ({ ...m, [r.id]: { attended: true, score: e.target.value } }))} /> },
    { header: '', align: 'right', cell: (r) => r.attended === null ? <IconButton icon={Trash2} label={`Remove ${r.studentName}'s seat`} tone="danger" onClick={() => unseat.mutate(r.id)} /> : null },
  ];
  return (
    <Modal open size="xl" title={s ? `${s.title}: ${dateTime(s.startsAt)}` : 'Sitting'} onClose={onClose} footer={<><Button variant="secondary" icon={Printer} onClick={() => window.print()}>Print the sheet</Button><Button variant="secondary" icon={MailCheck} loading={invite.isPending} onClick={() => { setError(null); invite.mutate(undefined, { onError: (e) => setError(errorMessage(e)) }); }}>Send invitations</Button><Button icon={Save} loading={save.isPending} onClick={() => { setError(null); save.mutate(undefined, { onError: (e) => setError(errorMessage(e)) }); }}>Save marks</Button></>}>
      {!q.data ? <Spinner /> : (
        <div className="space-y-4">
          {error && <Alert>{error}</Alert>}
          <p className="text-sm text-slate-600 dark:text-slate-300"><MapPin size={14} className="mr-1 inline" />{s!.venueName}{s!.venueAddress ? `, ${s!.venueAddress}` : ''}, {s!.city}. {q.data.rows.length} student{q.data.rows.length === 1 ? '' : 's'}{s!.capacity ? ` of ${s!.capacity} seats` : ''}. Tick “Came” and enter the marks after the test.</p>
          {q.data.rows.length === 0 ? <EmptyState icon={Users} title="Nobody is seated here yet" tone="sky">Use “Seat the students” on the Screening test tab to fill every sitting at once, or add children below.</EmptyState> : <DataTable columns={cols} rows={q.data.rows} rowKey={(r) => r.id} />}
          {s!.status !== 'done' && q.data.rows.length > 0 && <Button variant="secondary" icon={Check} loading={done.isPending} onClick={() => done.mutate(undefined)}>All marks are in: mark this sitting as done</Button>}
          {(free.data?.length ?? 0) > 0 && (
            <div className="rounded-xl border border-slate-200 p-4 dark:border-white/10">
              <div className="mb-2 font-bold">Seat more children here</div>
              <ul className="max-h-48 space-y-1 overflow-y-auto text-sm">{free.data!.map((c) => <li key={c.id}><label className="flex items-center gap-2"><input type="checkbox" className="h-4 w-4" checked={adding.includes(c.id)} onChange={(e) => setAdding(e.target.checked ? [...adding, c.id] : adding.filter((x) => x !== c.id))} /> {c.studentName} <span className="text-slate-500">({c.className}, {c.application.schoolName})</span></label></li>)}</ul>
              <Button className="mt-3" variant="secondary" icon={Plus} disabled={!adding.length} loading={assign.isPending} onClick={() => { setError(null); assign.mutate(undefined, { onError: (e) => setError(errorMessage(e)) }); }}>Seat {adding.length || ''} selected</Button>
            </div>
          )}
        </div>
      )}
      {s && q.data && (
        <PrintPortal>
          <h1 style={{ fontSize: 20, margin: 0 }}>{q.data.session.program.title}: attendance and marks</h1>
          <p style={{ margin: '4px 0 12px', fontSize: 13 }}>{s.title} · {dateTime(s.startsAt)} · {s.venueName}, {s.city}</p>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
            <thead><tr>{['Roll no.', 'Student', 'Class', 'School', 'Signature', `Marks / ${total}`].map((h) => <th key={h} style={{ border: '1px solid #444', padding: 5, textAlign: 'left', background: '#eee' }}>{h}</th>)}</tr></thead>
            <tbody>{q.data.rows.map((r) => <tr key={r.id} className="osch-keep">{[r.rollNo, r.studentName, r.className, r.application.schoolName, '', ''].map((c, i) => <td key={i} style={{ border: '1px solid #444', padding: '9px 5px' }}>{c}</td>)}</tr>)}</tbody>
          </table>
        </PrintPortal>
      )}
    </Modal>
  );
}

function Sittings({ programId }: { programId: string }) {
  const q = useQuery({ queryKey: K('sessions', programId), queryFn: () => svc.testSessions(programId) });
  const seating = useQuery({ queryKey: K('seating', programId), queryFn: () => svc.seatingPreview(programId) });
  const [editing, setEditing] = useState<TestSession | 'new' | null>(null);
  const [roster, setRoster] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const seat = useAction(() => svc.autoSeat(programId), { success: 'Students seated', invalidate: [...ALL] });
  const remove = useAction((id: string) => svc.removeSession(id), { success: 'Sitting removed', invalidate: [...ALL] });
  const invite = useAction((id: string) => svc.invite(id), { success: 'Invitations sent', invalidate: [...ALL] });
  const fail = (e: unknown) => setError(errorMessage(e));
  const cols: Column<TestSession>[] = [
    { header: 'Sitting', cell: (s) => <div><div className="font-semibold text-slate-900 dark:text-white">{s.title}</div><div className="text-xs text-slate-500">{s.mode === 'school_visit' ? 'Our team visits' : 'At a venue'} · {s.venueName}, {s.city}</div></div> },
    { header: 'When', cell: (s) => dateTime(s.startsAt) },
    { header: 'Seated', align: 'right', cell: (s) => `${s.seated}${s.capacity ? ` / ${s.capacity}` : ''}` },
    { header: 'Marked', align: 'right', cell: (s) => `${s.marked} / ${s.seated}` },
    { header: 'Status', cell: (s) => <Badge tone={STATUS_TONE[s.status]}>{s.status}{s.invitedAt ? ' · invited' : ''}</Badge> },
    { header: '', align: 'right', cell: (s) => <div className="flex justify-end gap-1"><Button variant="ghost" icon={Users} onClick={() => setRoster(s.id)}>Open</Button><Button variant="ghost" icon={MailCheck} disabled={!s.seated} onClick={() => { setError(null); invite.mutate(s.id, { onError: fail }); }}>Invite</Button><IconButton icon={Pencil} label={`Edit ${s.title}`} onClick={() => setEditing(s)} /><IconButton icon={Trash2} label={`Delete ${s.title}`} tone="danger" onClick={() => { setError(null); remove.mutate(s.id, { onError: fail }); }} /></div> },
  ];
  const pv = seating.data;
  return (
    <div className="space-y-5">
      {error && <Alert>{error}</Alert>}
      <Card title="1. Sittings of the test" icon={CalendarClock} tone="sky" padded={false} actions={<Button icon={Plus} onClick={() => setEditing('new')}>Add a sitting</Button>}>
        {q.isLoading ? <div className="p-5"><Spinner /></div> : q.data?.sessions.length === 0 ? <EmptyState icon={CalendarClock} title="No sitting planned yet" tone="sky">Plan where and when the test is held: a venue in each city, or a visit to a school. Then seat the students.</EmptyState> : <DataTable columns={cols} rows={q.data?.sessions ?? []} rowKey={(s) => s.id} />}
      </Card>
      <Card title="2. Seat the students" icon={Wand2} tone="teal">
        {!pv ? <Spinner /> : pv.waiting === 0 ? <p className="text-slate-600 dark:text-slate-300">Nobody is waiting for a seat. Students appear here once their school’s application is accepted.</p> : (
          <div className="space-y-3">
            <p className="text-slate-700 dark:text-slate-200"><b>{pv.waiting}</b> student{pv.waiting === 1 ? ' is' : 's are'} waiting for a seat. With the sittings above, <b>{pv.willSeat}</b> can be seated now{pv.unplaced ? <>, and <b className="text-rose-700">{pv.unplaced}</b> have no sitting in their city yet</> : ''}. Each child gets a roll number.</p>
            {pv.unplaced > 0 && <ul className="flex flex-wrap gap-2 text-sm">{pv.cities.filter((c) => c.unplaced > 0).map((c) => <li key={c.city}><Badge tone="rose">{c.city}: {c.unplaced} need a sitting</Badge></li>)}</ul>}
            <Button icon={Wand2} disabled={!pv.willSeat} loading={seat.isPending} onClick={() => { setError(null); seat.mutate(undefined, { onError: fail }); }}>Seat {pv.willSeat} student{pv.willSeat === 1 ? '' : 's'}</Button>
          </div>
        )}
      </Card>
      <p className="text-sm text-slate-500">3. Send the invitations (each school gets the date, venue and a link to print its students’ slips). 4. After the test, open the sitting and enter the marks. 5. Choose the winners below.</p>
      {editing && <SessionModal programId={programId} session={editing === 'new' ? null : editing} onClose={() => setEditing(null)} />}
      {roster && <RosterModal id={roster} onClose={() => setRoster(null)} />}
    </div>
  );
}

function MeritList({ programId }: { programId: string }) {
  const [f, setF] = useState({ province: '', city: '', level: '' });
  const q = useQuery({ queryKey: K('merit', programId, f), queryFn: () => svc.merit(programId, f) });
  const programs = useQuery({ queryKey: ['sponsorship', 'programs'], queryFn: sponsorshipService.programs });
  const program = programs.data?.find((p) => p.id === programId);
  const [count, setCount] = useState('');
  const [ties, setTies] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [certs, setCerts] = useState(false);
  useEffect(() => { if (!count && program?.slots) setCount(String(program.slots)); }, [program, count]);
  const select = useAction(() => svc.selectTop(programId, Number(count), ties), { success: 'Winners chosen', invalidate: [...ALL] });
  const announce = useAction(() => svc.announce(programId), { success: 'Results sent to the schools', invalidate: [...ALL] });
  const rows = q.data?.rows ?? [];
  const winners = rows.filter((r) => r.status === 'selected' || r.status === 'awarded');
  const cols: Column<MeritRow>[] = [
    { header: 'Rank', align: 'right', cell: (r) => <b>{r.rank}</b> },
    { header: 'Student', cell: (r) => <div><div className="font-semibold text-slate-900 dark:text-white">{r.studentName}</div><div className="text-xs text-slate-500">{r.rollNo} · {r.className}</div></div> },
    { header: 'School', cell: (r) => <div>{r.school}<div className="text-xs text-slate-500">{r.city}, {r.province}</div></div> },
    { header: `Marks / ${q.data?.totalMarks ?? 100}`, align: 'right', cell: (r) => r.score },
    { header: 'Result', cell: (r) => <Badge tone={r.status === 'selected' || r.status === 'awarded' ? 'emerald' : 'slate'}>{r.status === 'selected' || r.status === 'awarded' ? r.status : 'not chosen'}</Badge> },
  ];
  const provinces = [...new Set(rows.map((r) => r.province))].sort();
  const date = new Date().toLocaleDateString('en-GB', { dateStyle: 'long' });
  return (
    <Card title="5. Merit list and winners" icon={Medal} tone="emerald" padded={false}>
      <div className="grid gap-3 p-4 sm:grid-cols-3">
        <Select value={f.province} onChange={(e) => setF({ ...f, province: e.target.value, city: '' })} aria-label="Province"><option value="">All provinces</option>{PROVINCES.map((p) => <option key={p}>{p}</option>)}</Select>
        <Input placeholder="City" value={f.city} onChange={(e) => setF({ ...f, city: e.target.value })} aria-label="City" />
        <Select value={f.level} onChange={(e) => setF({ ...f, level: e.target.value })} aria-label="Class"><option value="">All classes</option>{Array.from({ length: 12 }, (_, i) => i + 1).map((n) => <option key={n} value={n}>Class {n}</option>)}</Select>
      </div>
      {error && <div className="px-4 pb-3"><Alert>{error}</Alert></div>}
      <div className="flex flex-wrap items-end gap-3 border-y border-slate-200/70 px-4 py-3 dark:border-white/5">
        <Field label="How many to choose"><Input className="w-28" type="number" min={1} value={count} onChange={(e) => setCount(e.target.value)} /></Field>
        <label className="flex items-center gap-2 pb-2 text-sm font-semibold"><input type="checkbox" className="h-4 w-4" checked={ties} onChange={(e) => setTies(e.target.checked)} /> Include everyone tied at the last place</label>
        <Button icon={Award} disabled={!count || !q.data?.total} loading={select.isPending} onClick={() => { setError(null); select.mutate(undefined, { onError: (e) => setError(errorMessage(e)) }); }}>Choose the winners</Button>
        <Button variant="secondary" icon={MailCheck} disabled={!winners.length} loading={announce.isPending} onClick={() => { setError(null); announce.mutate(undefined, { onError: (e) => setError(errorMessage(e)) }); }}>{q.data?.announcedAt ? 'Send the results again' : 'Announce to the schools'}</Button>
        <Button variant="secondary" icon={Printer} disabled={!winners.length} onClick={() => setCerts(true)}>Certificates</Button>
      </div>
      <p className="px-4 py-2 text-sm text-slate-500">{q.data ? `${q.data.total} student${q.data.total === 1 ? '' : 's'} marked${q.data.shown < q.data.total ? ` (first ${q.data.shown} shown)` : ''}. Marks are never shown to the schools: they only hear whether their child was chosen.` : ''}{provinces.length > 1 ? '' : ''}</p>
      {q.isLoading ? <div className="p-5"><Spinner /></div> : rows.length === 0 ? <EmptyState icon={ClipboardList} title="No marks yet" tone="emerald">After the test, enter the marks in each sitting. The merit list appears here.</EmptyState> : <DataTable columns={cols} rows={rows} rowKey={(r) => r.id} searchText={(r) => [r.studentName, r.school, r.rollNo, r.city]} />}
      {certs && (
        <Modal open title="Certificates" onClose={() => setCerts(false)} footer={<><Button variant="secondary" onClick={() => setCerts(false)}>Close</Button><Button icon={Printer} onClick={() => window.print()}>Print {winners.length} certificate{winners.length === 1 ? '' : 's'}</Button></>}>
          <p className="text-slate-600 dark:text-slate-300">One A4 page for each chosen student ({winners.length}). Press Print, then choose “Save as PDF” if you want a file.</p>
          <PrintPortal landscape>{winners.map((w) => <Certificate key={w.id} name={w.studentName} school={w.school} program={program?.title ?? ''} sponsor={program?.sponsor?.name ?? null} date={date} />)}</PrintPortal>
        </Modal>
      )}
    </Card>
  );
}

/** The grand screening test, from the first sitting to the winners. */
export function ScreeningTab() {
  const programs = useQuery({ queryKey: ['sponsorship', 'programs'], queryFn: sponsorshipService.programs });
  const open = useMemo(() => programs.data?.filter((p) => p.isPublic) ?? [], [programs.data]);
  const [programId, setProgramId] = useState('');
  useEffect(() => { if (!programId && open.length) setProgramId(open[0]!.id); }, [open, programId]);
  if (programs.isLoading) return <Spinner />;
  if (!open.length) return <EmptyState icon={ClipboardList} title="No open program yet" tone="teal">The screening test is for programs that are open to every school. Open one under “Programs”.</EmptyState>;
  return (
    <div className="space-y-5">
      <Card title="Screening test" icon={ClipboardList} tone="teal">
        <Field label="Program"><Select value={programId} onChange={(e) => setProgramId(e.target.value)} aria-label="Program">{open.map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}</Select></Field>
      </Card>
      {programId && <><Sittings programId={programId} /><MeritList programId={programId} /></>}
    </div>
  );
}
