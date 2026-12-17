import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Camera, KeyRound, Lock, Trash2, UserRound } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Alert, Avatar, Button, Card, Field, Input, PageHeader, Spinner, TextArea } from '@/components/ui';
import { useToast } from '@/components/ui/Toast/Toast';
import { useAuth } from '@/features/auth/AuthProvider';
import { AccountModal } from '@/features/auth/components/AccountModal';
import { MyPhotoModal } from '@/features/photos/MyPhotoModal';
import { errorMessage } from '@/lib/errors';
import { onSubmit } from '@/lib/forms';
import { api } from '@/services/api/http';

interface ProfileData {
  locked: { label: string; value: string }[];
  email: string | null;
  fields: { phone: string | null; address: string | null; emergencyContactName: string | null; emergencyContactPhone: string | null; dateOfBirth: string | null };
  dateOfBirthLocked: boolean;
}
type Form = { phone: string; address: string; emergencyContactName: string; emergencyContactPhone: string; dateOfBirth: string };

const PROFILE_KEY = ['my-profile'] as const;
const toForm = (f: ProfileData['fields']): Form => ({ phone: f.phone ?? '', address: f.address ?? '', emergencyContactName: f.emergencyContactName ?? '', emergencyContactPhone: f.emergencyContactPhone ?? '', dateOfBirth: f.dateOfBirth ?? '' });

/** Whole years between a date of birth and today. */
function ageOf(dob: string): number | null {
  const d = new Date(`${dob}T00:00:00`);
  if (Number.isNaN(d.getTime())) return null;
  const now = new Date();
  let age = now.getFullYear() - d.getFullYear();
  if (now.getMonth() < d.getMonth() || (now.getMonth() === d.getMonth() && now.getDate() < d.getDate())) age--;
  return age;
}

/**
 * "My profile", for every role: the details the person keeps themselves (phone, address, emergency
 * contact, a date of birth when the school has none) and, greyed out and locked, what the school or the
 * platform owner recorded (name, User ID, role, staff or admission number).
 */
export function MyProfilePage() {
  const { me } = useAuth();
  const toast = useToast();
  const qc = useQueryClient();
  const [account, setAccount] = useState(false);
  const [photo, setPhoto] = useState(false);
  const q = useQuery({ queryKey: PROFILE_KEY, queryFn: () => api<ProfileData>('/profile') });
  const [form, setForm] = useState<Form | null>(null);
  useEffect(() => { if (q.data) setForm(toForm(q.data.fields)); }, [q.data]);
  const save = useMutation({
    mutationFn: (f: Form) => api<ProfileData>('/profile', { method: 'PATCH', body: { phone: f.phone, address: f.address, emergencyContactName: f.emergencyContactName, emergencyContactPhone: f.emergencyContactPhone, ...(q.data && !q.data.dateOfBirthLocked && { dateOfBirth: f.dateOfBirth }) } }),
    onSuccess: (d) => { qc.setQueryData(PROFILE_KEY, d); toast.success('Your profile is saved'); },
    onError: (e) => toast.error(errorMessage(e)),
  });
  if (me?.scope !== 'school') return null;
  const name = `${me.user.firstName} ${me.user.lastName}`;
  const d = q.data;
  const set = (k: keyof Form) => (e: { target: { value: string } }) => setForm((f) => (f ? { ...f, [k]: e.target.value } : f));
  const age = form?.dateOfBirth ? ageOf(form.dateOfBirth) : null;

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <PageHeader title="My profile" sub="Your details, and the account you sign in with" icon={UserRound} tone="primary" />
      <Card padded>
        <div className="flex flex-wrap items-center gap-4">
          <button onClick={() => setPhoto(true)} className="group relative rounded-full" aria-label="Change my picture">
            <Avatar photoKey={me.user.photoKey} name={name} size="lg" />
            <span className="absolute inset-0 grid place-items-center rounded-full bg-slate-900/55 text-white opacity-0 transition group-hover:opacity-100"><Camera size={20} /></span>
          </button>
          <div className="min-w-0 flex-1">
            <div className="truncate text-xl font-bold text-slate-900 dark:text-white">{name}</div>
            <div className="text-sm text-slate-500">{me.roles.map((r) => r.name).join(' · ')}</div>
          </div>
          <Button variant="secondary" icon={KeyRound} onClick={() => setAccount(true)}>Email and password</Button>
        </div>
      </Card>

      {q.isLoading && <Spinner />}
      {q.error && <Alert>Your profile could not be loaded.</Alert>}

      {d && form && (
        <>
          <Card title="Your details" icon={UserRound} tone="primary" padded>
            <form onSubmit={onSubmit(() => save.mutate(form))} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Phone" hint="Used by the school to reach you"><Input inputMode="tel" maxLength={20} value={form.phone} onChange={set('phone')} placeholder="0300 1234567" /></Field>
                <Field label="Date of birth" hint={d.dateOfBirthLocked ? 'Recorded by your school' : age !== null ? `${age} years old` : 'Optional'}>
                  <Input type="date" value={form.dateOfBirth} disabled={d.dateOfBirthLocked} max={new Date().toISOString().slice(0, 10)} onChange={set('dateOfBirth')} />
                </Field>
              </div>
              <Field label="Address"><TextArea rows={2} maxLength={300} value={form.address} onChange={set('address')} placeholder="House, street, area, city" /></Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Emergency contact name"><Input maxLength={100} value={form.emergencyContactName} onChange={set('emergencyContactName')} /></Field>
                <Field label="Emergency contact phone"><Input inputMode="tel" maxLength={20} value={form.emergencyContactPhone} onChange={set('emergencyContactPhone')} /></Field>
              </div>
              <div className="flex justify-end"><Button type="submit" loading={save.isPending}>Save</Button></div>
            </form>
          </Card>

          <Card title="Set by your school" icon={Lock} tone="slate" padded>
            <p className="mb-4 text-sm text-slate-500">These were recorded by your school, or by the platform owner when the school registered. You cannot change them here. To correct one, ask your school administrator.</p>
            <dl className="grid gap-3 sm:grid-cols-2">
              {d.locked.map((r) => (
                <div key={r.label} className="rounded-lg border border-slate-200 bg-slate-100/70 px-3.5 py-2.5 dark:border-white/10 dark:bg-white/5">
                  <dt className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500"><Lock size={11} /> {r.label}</dt>
                  <dd className="mt-0.5 break-words text-slate-700 dark:text-slate-200">{r.value}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </>
      )}
      <Card title="Your data" icon={Trash2} tone="slate" padded>
        <p className="text-sm text-slate-600 dark:text-slate-300">You can ask us to delete your account and the personal information we hold about you.</p>
        <a href="/delete-account" className="mt-3 inline-flex text-sm font-bold text-primary-700 hover:underline dark:text-primary-300">Delete my account and data</a>
      </Card>
      <AccountModal open={account} onClose={() => setAccount(false)} />
      <MyPhotoModal open={photo} onClose={() => setPhoto(false)} />
    </div>
  );
}
