import { Check, ClipboardList, Download, FileText, Save, Users, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Alert, Badge, Button, Card, DataTable, EmptyState, Field, Input, Modal, Select, Spinner, TextArea, type Column, type Tone } from '@/components/ui';
import { FormDesigner } from '@/features/forms/components/FormDesigner';
import type { CustomForm } from '@/features/forms/forms';
import { openScholarshipService as svc, type ApplicantRow, type ApplicationRow } from '@/features/sponsorship/openScholarships';
import { sponsorshipService } from '@/features/sponsorship/sponsorship';
import { formatDate } from '@/lib/format';
import { useAction } from '@/lib/hooks/useAction';
import { errorMessage } from '@/lib/errors';

const K = (name: string, ...rest: unknown[]) => ['sponsorship', 'open', name, ...rest] as const;
const APP_TONE: Record<ApplicationRow['status'], Tone> = { submitted: 'amber', approved: 'emerald', rejected: 'rose' };
const APPLICANT_STATUSES = ['applied', 'shortlisted', 'tested', 'selected', 'rejected', 'awarded'] as const;
const STATUS_TONE: Record<string, Tone> = { applied: 'slate', shortlisted: 'sky', tested: 'amber', selected: 'emerald', rejected: 'rose', awarded: 'emerald' };

const answerText = (v: unknown) => (Array.isArray(v) ? v.join(', ') : typeof v === 'boolean' ? (v ? 'Yes' : 'No') : String(v));

function ProgramPicker({ value, onChange, all = true }: { value: string; onChange: (id: string) => void; all?: boolean }) {
  const programs = useQuery({ queryKey: ['sponsorship', 'programs'], queryFn: sponsorshipService.programs });
  return (
    <Select value={value} onChange={(e) => onChange(e.target.value)} aria-label="Program">
      {all && <option value="">All programs</option>}
      {programs.data?.map((p) => <option key={p.id} value={p.id}>{p.title}{p.isPublic ? '' : ' (not public)'}</option>)}
    </Select>
  );
}

/** Who applied: each school's application, with its students and answers, to accept or decline. */
function ApplicationModal({ id, onClose }: { id: string; onClose: () => void }) {
  const q = useQuery({ queryKey: K('application', id), queryFn: () => svc.application(id) });
  const [note, setNote] = useState('');
  const decide = useAction((status: 'approved' | 'rejected') => svc.decide(id, status, note), { success: 'Decision sent to the school', invalidate: [['sponsorship']], onDone: onClose });
  const a = q.data;
  return (
    <Modal open size="lg" title={a ? `${a.schoolName}, ${a.city}` : 'Application'} onClose={onClose} footer={a?.status === 'submitted' ? <><Button variant="danger" icon={X} loading={decide.isPending} onClick={() => decide.mutate('rejected')}>Decline</Button><Button icon={Check} loading={decide.isPending} onClick={() => decide.mutate('approved')}>Accept</Button></> : <Button variant="secondary" onClick={onClose}>Close</Button>}>
      {!a ? <Spinner /> : (
        <div className="space-y-5">
          <dl className="grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
            {([['Program', a.program.title], ['Province', a.province], ['City', a.city], ['Address', a.address], ['Registration no.', a.registrationNo], ['Contact', a.contactName], ['Email', a.contactEmail], ['WhatsApp', a.contactPhone], ['Applied', formatDate(a.createdAt)]] as const).filter(([, v]) => v).map(([k, v]) => <div key={k}><dt className="inline font-semibold text-slate-500">{k}: </dt><dd className="inline">{v}</dd></div>)}
          </dl>
          {a.schoolForm.fields.length > 0 && <dl className="grid gap-1 rounded-lg bg-slate-500/5 p-3 text-sm">{a.schoolForm.fields.map((f) => a.answers[f.id] !== undefined && <div key={f.id}><dt className="inline font-semibold text-slate-500">{f.label}: </dt><dd className="inline">{answerText(a.answers[f.id])}</dd></div>)}</dl>}
          <div>
            <h3 className="mb-2 flex items-center gap-2 font-bold"><Users size={16} /> Students ({a.applicants.length})</h3>
            <ul className="divide-y divide-slate-200/70 rounded-lg border border-slate-200/70 dark:divide-white/5 dark:border-white/10">
              {a.applicants.map((s) => (
                <li key={s.id} className="p-3 text-sm"><div className="flex flex-wrap items-center gap-2"><span className="font-semibold">{s.studentName}</span><span className="text-slate-500">{s.fatherName ? `s/o ${s.fatherName} · ` : ''}{s.className}{s.gender ? ` · ${s.gender}` : ''}</span><Badge tone={STATUS_TONE[s.status] ?? 'slate'}>{s.status}</Badge></div>
                  {a.studentForm.fields.some((f) => s.answers[f.id] !== undefined) && <dl className="mt-1 grid gap-0.5 text-slate-600 dark:text-slate-300">{a.studentForm.fields.map((f) => s.answers[f.id] !== undefined && <div key={f.id}><dt className="inline font-semibold text-slate-500">{f.label}: </dt><dd className="inline">{answerText(s.answers[f.id])}</dd></div>)}</dl>}</li>
              ))}
            </ul>
          </div>
          {a.status === 'submitted' ? <Field label="Note to the school (optional)" hint="Sent in the email with your decision"><TextArea rows={3} maxLength={1000} value={note} onChange={(e) => setNote(e.target.value)} /></Field> : a.reviewNote && <p className="rounded-lg bg-slate-500/5 p-3 text-sm"><b>Our note:</b> {a.reviewNote}</p>}
        </div>
      )}
    </Modal>
  );
}

export function OpenApplications() {
  const [programId, setProgramId] = useState('');
  const [province, setProvince] = useState('');
  const [status, setStatus] = useState('');
  const [open, setOpen] = useState<string | null>(null);
  const list = useQuery({ queryKey: K('applications', programId, province, status), queryFn: () => svc.applications({ programId, province, status }) });
  const pool = useQuery({ queryKey: K('places', programId), queryFn: () => svc.applicants({ programId }) });
  const provinces = [...new Set(pool.data?.places.map((p) => p.province) ?? [])].sort();
  const cols: Column<ApplicationRow>[] = [
    { header: 'School', cell: (a) => <div><div className="font-semibold text-slate-900 dark:text-white">{a.schoolName}</div><div className="text-xs text-slate-500">{a.city}, {a.province}</div></div> },
    { header: 'Program', cell: (a) => a.program.title },
    { header: 'Students', align: 'right', cell: (a) => a.studentCount },
    { header: 'Contact', cell: (a) => <div className="text-sm"><div>{a.contactName}</div><div className="text-xs text-slate-500">{a.contactEmail}</div></div> },
    { header: 'Applied', cell: (a) => formatDate(a.createdAt) },
    { header: 'Status', cell: (a) => <Badge tone={APP_TONE[a.status]}>{a.status === 'submitted' ? 'waiting' : a.status}</Badge> },
    { header: '', align: 'right', cell: (a) => <Button variant="ghost" onClick={() => setOpen(a.id)}>{a.status === 'submitted' ? 'Review' : 'View'}</Button> },
  ];
  return (
    <Card title="Applications from schools" icon={ClipboardList} tone="teal" padded={false}
      actions={<div className="flex flex-wrap gap-2"><ProgramPicker value={programId} onChange={setProgramId} /><Select value={province} onChange={(e) => setProvince(e.target.value)} aria-label="Province"><option value="">All provinces</option>{provinces.map((p) => <option key={p}>{p}</option>)}</Select><Select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Status"><option value="">Any status</option><option value="submitted">Waiting</option><option value="approved">Accepted</option><option value="rejected">Declined</option></Select></div>}>
      {list.isLoading ? <div className="p-5"><Spinner /></div> : list.data?.length === 0 ? <EmptyState icon={ClipboardList} title="No applications yet" tone="teal">When a school applies from the public Scholarships page, it appears here for you to accept or decline.</EmptyState> : <DataTable columns={cols} rows={list.data ?? []} rowKey={(a) => a.id} searchText={(a) => [a.schoolName, a.city, a.contactName, a.contactEmail]} />}
      {open && <ApplicationModal id={open} onClose={() => setOpen(null)} />}
    </Card>
  );
}

/** Every child put forward by every school, in one list you can filter by place and class, and export. */
export function StudentPool() {
  const [f, setF] = useState({ programId: '', province: '', city: '', level: '', gender: '', status: '', q: '' });
  const [picked, setPicked] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const q = useQuery({ queryKey: K('pool', f), queryFn: () => svc.applicants(f) });
  const places = q.data?.places ?? [];
  const provinces = useMemo(() => [...new Set(places.map((p) => p.province))].sort(), [places]);
  const cities = useMemo(() => places.filter((p) => !f.province || p.province === f.province).map((p) => p.city).sort(), [places, f.province]);
  const set = (k: keyof typeof f, v: string) => { setPicked([]); setF((x) => ({ ...x, [k]: v, ...(k === 'province' ? { city: '' } : {}) })); };
  const mark = useAction((status: string) => svc.setApplicantStatus(picked, status), { success: 'Updated', invalidate: [['sponsorship']], onDone: () => setPicked([]) });
  const exportCsv = useAction(() => svc.downloadCsv(f), { success: 'Downloaded' });
  const rows = q.data?.rows ?? [];
  const allPicked = rows.length > 0 && rows.every((r) => picked.includes(r.id));
  const cols: Column<ApplicantRow>[] = [
    { header: 'Pick', cell: (r) => <input type="checkbox" aria-label={`Select ${r.studentName}`} className="h-4 w-4" checked={picked.includes(r.id)} onChange={(e) => setPicked(e.target.checked ? [...picked, r.id] : picked.filter((x) => x !== r.id))} /> },
    { header: 'Student', cell: (r) => <div><div className="font-semibold text-slate-900 dark:text-white">{r.studentName}</div><div className="text-xs text-slate-500">{r.fatherName ? `s/o ${r.fatherName}` : ''}</div></div> },
    { header: 'Class', cell: (r) => r.className },
    { header: 'School', cell: (r) => r.application.schoolName },
    { header: 'City', cell: (r) => <div>{r.city}<div className="text-xs text-slate-500">{r.province}</div></div> },
    { header: 'Status', cell: (r) => <Badge tone={STATUS_TONE[r.status] ?? 'slate'}>{r.status}</Badge> },
  ];
  return (
    <Card title="Student pool" icon={Users} tone="sky" padded={false} actions={<Button variant="secondary" icon={Download} loading={exportCsv.isPending} onClick={() => { setError(null); exportCsv.mutate(undefined, { onError: (e) => setError(errorMessage(e)) }); }}>Export to Excel</Button>}>
      <div className="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
        <ProgramPicker value={f.programId} onChange={(v) => set('programId', v)} />
        <Select value={f.province} onChange={(e) => set('province', e.target.value)} aria-label="Province"><option value="">All provinces</option>{provinces.map((p) => <option key={p}>{p}</option>)}</Select>
        <Select value={f.city} onChange={(e) => set('city', e.target.value)} aria-label="City"><option value="">All cities</option>{[...new Set(cities)].map((c) => <option key={c}>{c}</option>)}</Select>
        <Select value={f.level} onChange={(e) => set('level', e.target.value)} aria-label="Class"><option value="">All classes</option>{Array.from({ length: 12 }, (_, i) => i + 1).map((n) => <option key={n} value={n}>Class {n}</option>)}</Select>
        <Select value={f.gender} onChange={(e) => set('gender', e.target.value)} aria-label="Gender"><option value="">Any gender</option><option value="female">Girls</option><option value="male">Boys</option><option value="other">Other</option></Select>
        <Select value={f.status} onChange={(e) => set('status', e.target.value)} aria-label="Status"><option value="">Any status</option>{APPLICANT_STATUSES.map((s) => <option key={s}>{s}</option>)}</Select>
        <Input placeholder="Search name or school" value={f.q} onChange={(e) => set('q', e.target.value)} aria-label="Search" />
      </div>
      {error && <div className="px-4 pb-3"><Alert>{error}</Alert></div>}
      <div className="flex flex-wrap items-center gap-2 border-y border-slate-200/70 px-4 py-2 text-sm dark:border-white/5">
        <label className="flex items-center gap-1.5"><input type="checkbox" aria-label="Select all shown" className="h-4 w-4" checked={allPicked} onChange={(e) => setPicked(e.target.checked ? rows.map((r) => r.id) : [])} /> All</label><span className="font-semibold">{q.data ? `${q.data.total.toLocaleString()} student${q.data.total === 1 ? '' : 's'}` : '…'}{q.data && q.data.shown < q.data.total ? ` (first ${q.data.shown} shown; narrow the filters or export all)` : ''}</span>
        {picked.length > 0 && <><span className="text-slate-400">·</span><span>{picked.length} selected, mark as:</span>{(['shortlisted', 'tested', 'selected', 'rejected'] as const).map((s) => <Button key={s} variant="secondary" loading={mark.isPending} onClick={() => mark.mutate(s)}>{s}</Button>)}</>}
      </div>
      {q.isLoading ? <div className="p-5"><Spinner /></div> : rows.length === 0 ? <EmptyState icon={Users} title="No students match" tone="sky">Students appear here when schools apply. Change the filters to see others.</EmptyState> : <DataTable columns={cols} rows={rows} rowKey={(r) => r.id} />}
    </Card>
  );
}

/** The owner designs what a school is asked, and what is asked about each student, per program. */
export function ApplicationForms() {
  const [programId, setProgramId] = useState('');
  const programs = useQuery({ queryKey: ['sponsorship', 'programs'], queryFn: sponsorshipService.programs });
  useEffect(() => { if (!programId && programs.data?.length) setProgramId(programs.data[0]!.id); }, [programs.data, programId]);
  const program = programs.data?.find((p) => p.id === programId);
  const [part, setPart] = useState<'school' | 'student'>('student');
  const q = useQuery({ queryKey: K('form', programId, part), queryFn: () => svc.form(programId, part), enabled: !!programId });
  const [form, setForm] = useState<CustomForm | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => { setForm(null); if (q.data) setForm(q.data); }, [q.data]);
  const save = useAction(() => svc.saveForm(programId, part, { intro: form!.intro, fields: form!.fields.filter((f) => f.label.trim()).map((f) => ({ ...f, options: f.options.map((o) => o.trim()).filter(Boolean) })) }), { success: 'Form saved', invalidate: [['sponsorship', 'open', 'form']] });
  if (programs.isLoading) return <Spinner />;
  if (!programs.data?.length) return <EmptyState icon={FileText} title="Make a program first" tone="teal">Create a scholarship program under “Programs & sponsors”, then design its application form here.</EmptyState>;
  return (
    <div className="space-y-5">
      <Card title="Application forms" icon={FileText} tone="teal">
        <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
          <Field label="Program"><ProgramPicker value={programId} onChange={setProgramId} all={false} /></Field>
          <div className="flex items-end"><div role="tablist" className="surface inline-flex gap-1 rounded-xl p-1">{([['student', 'About each student'], ['school', 'About the school']] as const).map(([k, l]) => <button key={k} role="tab" aria-selected={part === k} onClick={() => setPart(k)} className={`focus-ring rounded-lg px-3.5 py-2 text-sm font-semibold ${part === k ? 'bg-primary-500/15 text-primary-800 dark:text-primary-200' : 'text-slate-600 hover:bg-slate-500/10 dark:text-slate-300'}`}>{l}</button>)}</div></div>
        </div>
        {program && !program.isPublic && <p className="mt-3 rounded-lg bg-amber-500/10 px-3 py-2 text-sm text-amber-800 dark:text-amber-200">This program is not public yet, so schools cannot see this form. Open the program under “Programs & sponsors” and tick “Open to every school”.</p>}
      </Card>
      {error && <Alert>{error}</Alert>}
      {!form ? <Spinner /> : (
        <Card title={part === 'student' ? 'Questions about each student' : 'Questions about the school'} icon={FileText} tone="teal" actions={<Button icon={Save} loading={save.isPending} onClick={() => { setError(null); save.mutate(undefined, { onError: (e) => setError(errorMessage(e)) }); }}>Save form</Button>}>
          <FormDesigner value={form} onChange={setForm} introLabel="Instructions (shown above the questions)"
            fixedNote={part === 'student' ? 'Always asked for each student: name, father’s name, gender and class. Add what else you need to choose fairly: marks, family income, a short essay, a teacher’s remark.' : 'Always asked of the school: its name, city, province, address, registration number and the contact person, whose email and WhatsApp number are verified. Add anything else you need to know.'}
            fixedPreview={part === 'student' ? ['Student’s name', 'Father’s name', 'Gender', 'Class'] : ['School name', 'Province and city', 'Contact person', 'Email and WhatsApp (verified)']} />
        </Card>
      )}
    </div>
  );
}
