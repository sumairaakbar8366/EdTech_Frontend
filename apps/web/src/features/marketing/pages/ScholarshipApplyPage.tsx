import { ArrowLeft, Check, MailCheck, Plus, ShieldCheck, Smartphone, Trash2 } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { Alert, Button, Field, Input, Select } from '@/components/ui';
import { DynamicFields } from '@/features/forms/components/DynamicFields';
import type { Answers } from '@/features/forms/forms';
import { PageIntro } from '@/features/marketing/components/PageParts';
import { SiteLayout } from '@/features/marketing/components/SiteLayout';
import { publicScholarshipService as svc, type ApplyStudent, type PublicProgramDetail } from '@/features/sponsorship/openScholarships';
import { pkr } from '@/features/sponsorship/sponsorship';
import { errorMessage } from '@/lib/errors';
import { formatDate } from '@/lib/format';

type StudentDraft = { studentName: string; fatherName: string; gender: '' | 'male' | 'female' | 'other'; level: string; answers: Answers };
const blank = (): StudentDraft => ({ studentName: '', fatherName: '', gender: '', level: '', answers: {} });
const STEPS = ['Verify', 'School', 'Students', 'Send'] as const;

/** Proves the contact person's email and WhatsApp number, the same way a school registers. */
function Verify({ phoneRequired, onDone }: { phoneRequired: boolean; onDone: (v: { email: string; emailProof: string; phone: string; phoneProof?: string }) => void }) {
  const [email, setEmail] = useState('');
  const [emailId, setEmailId] = useState<string | null>(null);
  const [emailCode, setEmailCode] = useState('');
  const [emailProof, setEmailProof] = useState<string | null>(null);
  const [phone, setPhone] = useState('');
  const [phoneId, setPhoneId] = useState<string | null>(null);
  const [phoneCode, setPhoneCode] = useState('');
  const [phoneProof, setPhoneProof] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const run = async (name: string, fn: () => Promise<void>) => { setBusy(name); setError(null); try { await fn(); } catch (e) { setError(errorMessage(e)); } finally { setBusy(null); } };
  const ready = !!emailProof && (!phoneRequired || !!phoneProof);
  return (
    <div className="space-y-6">
      <p className="text-slate-600">We send a code to your email{phoneRequired ? ' and another to your WhatsApp' : ''}. This keeps the application real and lets us write to you.</p>
      {error && <Alert>{error}</Alert>}
      <div className="rounded-xl border border-slate-200 p-4">
        <div className="mb-3 flex items-center gap-2 font-bold"><MailCheck size={18} className="text-primary-700" /> Your email {emailProof && <span className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-700"><Check size={15} /> verified</span>}</div>
        <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
          <Input type="email" autoComplete="email" placeholder="principal@yourschool.edu.pk" aria-label="Email" disabled={!!emailProof} value={email} onChange={(e) => { setEmail(e.target.value); setEmailId(null); }} />
          {!emailProof && <Button loading={busy === 'email'} disabled={!email.includes('@')} onClick={() => run('email', async () => { setEmailId((await svc.emailCode(email.trim())).verificationId); })}>{emailId ? 'Send again' : 'Send code'}</Button>}
        </div>
        {emailId && !emailProof && <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto]"><Input inputMode="numeric" maxLength={6} placeholder="6-digit code" aria-label="Email code" value={emailCode} onChange={(e) => setEmailCode(e.target.value.replace(/\D/g, ''))} /><Button loading={busy === 'emailv'} disabled={emailCode.length !== 6} onClick={() => run('emailv', async () => setEmailProof((await svc.emailVerify(email.trim(), emailId, emailCode)).proof))}>Verify</Button></div>}
      </div>
      {phoneRequired && (
        <div className="rounded-xl border border-slate-200 p-4">
          <div className="mb-3 flex items-center gap-2 font-bold"><Smartphone size={18} className="text-primary-700" /> Your WhatsApp number {phoneProof && <span className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-700"><Check size={15} /> verified</span>}</div>
          <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
            <Input type="tel" autoComplete="tel" placeholder="0300 1234567" aria-label="WhatsApp number" disabled={!!phoneProof} value={phone} onChange={(e) => { setPhone(e.target.value); setPhoneId(null); }} />
            {!phoneProof && <Button loading={busy === 'phone'} disabled={phone.replace(/\D/g, '').length < 10} onClick={() => run('phone', async () => { setPhoneId((await svc.phoneCode(phone.trim())).verificationId); })}>{phoneId ? 'Send again' : 'Send code'}</Button>}
          </div>
          {phoneId && !phoneProof && <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto]"><Input inputMode="numeric" maxLength={6} placeholder="6-digit code" aria-label="WhatsApp code" value={phoneCode} onChange={(e) => setPhoneCode(e.target.value.replace(/\D/g, ''))} /><Button loading={busy === 'phonev'} disabled={phoneCode.length !== 6} onClick={() => run('phonev', async () => setPhoneProof((await svc.phoneVerify(phone.trim(), phoneId, phoneCode)).proof))}>Verify</Button></div>}
        </div>
      )}
      {!phoneRequired && <Field label="Your mobile number" required><Input type="tel" autoComplete="tel" placeholder="0300 1234567" value={phone} onChange={(e) => setPhone(e.target.value)} /></Field>}
      <Button disabled={!ready || (!phoneRequired && phone.replace(/\D/g, '').length < 10)} onClick={() => onDone({ email: email.trim().toLowerCase(), emailProof: emailProof!, phone: phone.trim(), phoneProof: phoneProof ?? undefined })}>Continue</Button>
    </div>
  );
}

function Wizard({ p }: { p: PublicProgramDetail }) {
  const [step, setStep] = useState(0);
  const [contact, setContact] = useState<{ email: string; emailProof: string; phone: string; phoneProof?: string } | null>(null);
  const [school, setSchool] = useState({ schoolName: '', province: '', city: '', address: '', registrationNo: '', contactName: '' });
  const [schoolAnswers, setSchoolAnswers] = useState<Answers>({});
  const [students, setStudents] = useState<StudentDraft[]>([blank()]);
  const [declared, setDeclared] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<{ reference: string; students: number; message: string } | null>(null);
  const levels = p.targetLevels.length ? p.targetLevels : Array.from({ length: 12 }, (_, i) => i + 1);
  const cityList = school.province ? p.cities[school.province] ?? [] : [];
  const setS = (k: keyof typeof school, v: string) => setSchool((x) => ({ ...x, [k]: v }));
  const setStudent = (i: number, patch: Partial<StudentDraft>) => setStudents((list) => list.map((s, n) => (n === i ? { ...s, ...patch } : s)));
  const schoolOk = !!school.schoolName.trim() && !!school.province && !!school.city.trim() && !!school.contactName.trim();
  const studentsOk = students.length > 0 && students.every((s) => s.studentName.trim() && s.level);

  const submit = async () => {
    if (!contact) return;
    setBusy(true); setError(null);
    try {
      const body = {
        schoolName: school.schoolName.trim(), province: school.province, city: school.city.trim(), address: school.address.trim() || undefined, registrationNo: school.registrationNo.trim() || undefined,
        contactName: school.contactName.trim(), contactEmail: contact.email, contactPhone: contact.phone, emailProof: contact.emailProof, phoneProof: contact.phoneProof, answers: schoolAnswers, declaration: declared,
        students: students.map((s): ApplyStudent => ({ studentName: s.studentName.trim(), fatherName: s.fatherName.trim() || undefined, gender: s.gender || undefined, level: Number(s.level), answers: s.answers })),
      };
      setDone(await svc.apply(p.id, body));
    } catch (e) { setError(errorMessage(e)); } finally { setBusy(false); }
  };

  if (done) return (
    <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
      <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-100 text-emerald-700"><ShieldCheck size={28} /></span>
      <h2 className="mt-4 font-display font-semibold">Application received</h2>
      <p className="mx-auto mt-2 max-w-lg text-slate-700">{done.message} We put forward {done.students} student{done.students === 1 ? '' : 's'}. Your reference is <b className="font-mono">{done.reference}</b>; a receipt is on its way to your email.</p>
      <Link to="/scholarships" className="mt-6 inline-flex rounded-lg px-5 py-2.5 text-sm font-semibold text-slate-700 ring-1 ring-slate-300 hover:bg-white">Back to scholarships</Link>
    </div>
  );

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
      <ol className="mb-6 flex flex-wrap gap-2" aria-label="Steps">{STEPS.map((s, i) => <li key={s} aria-current={i === step ? 'step' : undefined} className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold ${i === step ? 'bg-orange-500 text-white' : i < step ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-500'}`}>{i < step ? <Check size={14} /> : <span>{i + 1}</span>}{s}</li>)}</ol>
      {error && <div className="mb-4"><Alert>{error}</Alert></div>}

      {step === 0 && <Verify phoneRequired={p.phoneRequired} onDone={(v) => { setContact(v); setStep(1); }} />}

      {step === 1 && (
        <div className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2"><Field label="School name" required><Input value={school.schoolName} maxLength={150} onChange={(e) => setS('schoolName', e.target.value)} /></Field></div>
            <Field label="Province" required><Select value={school.province} onChange={(e) => setS('province', e.target.value)}><option value="">Choose…</option>{p.provinces.map((x) => <option key={x}>{x}</option>)}</Select></Field>
            <Field label="City or town" required><Input list="osch-cities" value={school.city} maxLength={80} onChange={(e) => setS('city', e.target.value)} /><datalist id="osch-cities">{cityList.map((c) => <option key={c} value={c} />)}</datalist></Field>
            <div className="sm:col-span-2"><Field label="School address"><Input value={school.address} maxLength={300} onChange={(e) => setS('address', e.target.value)} /></Field></div>
            <Field label="Registration number (if any)"><Input value={school.registrationNo} maxLength={60} onChange={(e) => setS('registrationNo', e.target.value)} /></Field>
            <Field label="Your name and role" required hint="The person we write to"><Input value={school.contactName} maxLength={120} placeholder="Ahmed Raza, Principal" onChange={(e) => setS('contactName', e.target.value)} /></Field>
          </div>
          {p.schoolForm.fields.length > 0 && <div className="border-t border-slate-200 pt-5">{p.schoolForm.intro && <p className="mb-3 text-slate-600">{p.schoolForm.intro}</p>}<DynamicFields form={p.schoolForm} answers={schoolAnswers} onChange={setSchoolAnswers} /></div>}
          <div className="flex gap-3"><Button variant="secondary" onClick={() => setStep(0)}>Back</Button><Button disabled={!schoolOk} onClick={() => setStep(2)}>Continue</Button></div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-5">
          <p className="text-slate-600">{p.studentForm.intro ?? `Add the students you recommend, up to ${p.maxPerSchool}. Choose the ones who work hard and need the support.`}</p>
          {students.map((s, i) => (
            <fieldset key={i} className="rounded-xl border border-slate-200 p-4">
              <legend className="px-2 text-sm font-bold text-slate-600">Student {i + 1}</legend>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Student’s name" required><Input value={s.studentName} maxLength={120} onChange={(e) => setStudent(i, { studentName: e.target.value })} /></Field>
                <Field label="Father’s name"><Input value={s.fatherName} maxLength={120} onChange={(e) => setStudent(i, { fatherName: e.target.value })} /></Field>
                <Field label="Class" required><Select value={s.level} onChange={(e) => setStudent(i, { level: e.target.value })}><option value="">Choose…</option>{levels.map((n) => <option key={n} value={n}>Class {n}</option>)}</Select></Field>
                <Field label="Gender"><Select value={s.gender} onChange={(e) => setStudent(i, { gender: e.target.value as StudentDraft['gender'] })}><option value="">Prefer not to say</option><option value="female">Girl</option><option value="male">Boy</option><option value="other">Other</option></Select></Field>
              </div>
              {p.studentForm.fields.length > 0 && <div className="mt-4"><DynamicFields form={p.studentForm} answers={s.answers} onChange={(answers) => setStudent(i, { answers })} /></div>}
              {students.length > 1 && <button type="button" onClick={() => setStudents((l) => l.filter((_, n) => n !== i))} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-rose-700 hover:underline"><Trash2 size={14} /> Remove this student</button>}
            </fieldset>
          ))}
          <Button variant="secondary" icon={Plus} disabled={students.length >= p.maxPerSchool} onClick={() => setStudents((l) => [...l, blank()])}>{students.length >= p.maxPerSchool ? `Most ${p.maxPerSchool} students` : 'Add another student'}</Button>
          <div className="flex gap-3"><Button variant="secondary" onClick={() => setStep(1)}>Back</Button><Button disabled={!studentsOk} onClick={() => setStep(3)}>Continue</Button></div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-5">
          <div className="rounded-xl bg-slate-50 p-4 text-[15px] leading-relaxed text-slate-700">
            <p><b>{school.schoolName}</b>, {school.city}, {school.province}</p>
            <p>{school.contactName} · {contact?.email} · {contact?.phone}</p>
            <p className="mt-2 font-semibold">{students.length} student{students.length === 1 ? '' : 's'}: <span className="font-normal">{students.map((s) => `${s.studentName} (Class ${s.level})`).join(', ')}</span></p>
          </div>
          <label className="flex items-start gap-2.5 text-slate-700"><input type="checkbox" className="mt-1 h-4 w-4 accent-orange-500" checked={declared} onChange={(e) => setDeclared(e.target.checked)} /><span>I confirm the details are true, that I may share these students’ details for this scholarship, and that I have their parents’ permission. I accept the <Link to="/terms" className="font-semibold text-primary-700 underline">Terms</Link> and <Link to="/privacy" className="font-semibold text-primary-700 underline">Privacy Policy</Link>.</span></label>
          <div className="flex gap-3"><Button variant="secondary" onClick={() => setStep(2)}>Back</Button><Button loading={busy} disabled={!declared} onClick={submit}>Send the application</Button></div>
        </div>
      )}
    </div>
  );
}

/** One program: what it offers, who can apply, and the application for any school. */
export function ScholarshipApplyPage() {
  const { id = '' } = useParams();
  const q = useQuery({ queryKey: ['public', 'scholarship', id], queryFn: () => svc.get(id), retry: false });
  const p = q.data;
  return (
    <SiteLayout title={p ? `${p.title} | Skool EdTech Scholarships` : 'Scholarship | Skool EdTech'}>
      {() => (
        <>
          <PageIntro kicker="Scholarship" title={p?.title ?? 'Scholarship'} text={p?.sponsor ? `Sponsored by ${p.sponsor.name}` : 'Apply for your school'} />
          <section className="py-10 sm:py-12"><div className="mx-auto max-w-3xl px-4 sm:px-8">
            <Link to="/scholarships" className="mb-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700 hover:underline"><ArrowLeft size={15} /> All scholarships</Link>
            {q.isLoading && <p className="text-slate-500" role="status">Loading…</p>}
            {q.isError && <Alert>{errorMessage(q.error, 'This program was not found.')}</Alert>}
            {p && (
              <div className="space-y-6">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
                  {p.description && <p className="leading-relaxed text-slate-700">{p.description}</p>}
                  <dl className="mt-4 grid gap-2 text-[15px] text-slate-700 sm:grid-cols-2">
                    {p.awardAmount !== null && <div><dt className="inline font-semibold text-slate-500">Each scholarship: </dt><dd className="inline">{pkr(p.awardAmount, p.currency)}</dd></div>}
                    {p.slots > 0 && <div><dt className="inline font-semibold text-slate-500">Scholarships: </dt><dd className="inline">{p.slots}</dd></div>}
                    <div><dt className="inline font-semibold text-slate-500">For: </dt><dd className="inline">{p.targetLevels.length ? `Class ${p.targetLevels.join(', ')}` : 'Every class'}</dd></div>
                    {p.deadline && <div><dt className="inline font-semibold text-slate-500">Apply by: </dt><dd className="inline">{formatDate(p.deadline)}</dd></div>}
                    <div><dt className="inline font-semibold text-slate-500">Each school may put forward: </dt><dd className="inline">up to {p.maxPerSchool} students</dd></div>
                  </dl>
                  {p.criteria && <div className="mt-4 rounded-lg bg-slate-50 p-4"><div className="mb-1 text-sm font-bold text-slate-600">Who can receive it</div><p className="leading-relaxed text-slate-700">{p.criteria}</p></div>}
                </div>
                {p.open ? <Wizard p={p} /> : <Alert>{p.closedReason ?? 'This program is closed.'}</Alert>}
              </div>
            )}
          </div></section>
        </>
      )}
    </SiteLayout>
  );
}
