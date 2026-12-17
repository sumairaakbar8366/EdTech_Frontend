import { MailCheck } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Alert, Button, Field, Input } from '@/components/ui';
import { AuthCard } from '@/features/auth/components/AuthCard';
import { useAuth } from '@/features/auth/AuthProvider';
import { ApiError, type DeviceChallenge } from '@/services/api/http';
import type { Me } from '@/types/session';

/**
 * Administrators, principals and accounts users sign in on a new browser or phone with a code emailed
 * to them (after the password). The device is then trusted for 30 days.
 */
export function DeviceCodeCard({ challenge, onDone, onBack }: { challenge: DeviceChallenge; onDone: (me: Me) => void; onBack: () => void }) {
  const { completeDeviceCode } = useAuth();
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      onDone(await completeDeviceCode(challenge.verificationId, code.trim()));
    } catch (err) {
      setError(err instanceof ApiError && err.status < 500 ? err.message : 'Something went wrong. Please try again.');
      setBusy(false);
    }
  }

  return (
    <AuthCard icon={MailCheck} title="Check your email" sub={`We sent a 6-digit code to ${challenge.email}. It expires in 10 minutes.`} back={false}>
      <form onSubmit={(e) => void submit(e)} className="space-y-4">
        <p className="text-sm text-slate-600 dark:text-slate-300">This is a new device for your account, so we confirm it is you. You will not be asked again on this device for 30 days.</p>
        {error && <Alert>{error}</Alert>}
        <Field label="Sign-in code">
          <Input autoFocus required inputMode="numeric" autoComplete="one-time-code" maxLength={6} pattern="\d{6}" value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))} placeholder="123456" className="text-center tracking-[0.4em]" />
        </Field>
        <Button type="submit" loading={busy} className="w-full py-3" disabled={code.length !== 6}>Verify and sign in</Button>
        <button type="button" onClick={onBack} className="w-full text-center text-sm font-semibold text-slate-600 hover:underline dark:text-slate-300">← Back to sign in</button>
      </form>
    </AuthCard>
  );
}
