import { Upload } from 'lucide-react';
import { useRef, useState } from 'react';
import { Alert, Button, Field, Input, Modal } from '@/components/ui';
import { useFeesAction } from '@/features/fees/hooks/useFees';
import { feeService } from '@/features/fees/services/feeService';
import { errorMessage } from '@/lib/errors';

const today = () => new Date().toISOString().slice(0, 10);

/** A parent or student sends a photo of the paid challan; the school checks it and marks the fee paid. */
export function ProofModal({ invoice, onClose }: { invoice: { id: string; invoiceNo: string; balance: number } | null; onClose: () => void }) {
  const file = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState({ amount: '', paidOn: today(), reference: '', note: '' });
  const [picked, setPicked] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const send = useFeesAction(() => feeService.submitProof(invoice!.id, { ...form, amount: form.amount || String(invoice!.balance), file: picked! }), {
    success: 'Sent to the school. You will be told when it is checked.',
    toastErrors: false,
    onDone: () => { setPicked(null); setForm({ amount: '', paidOn: today(), reference: '', note: '' }); setError(null); onClose(); },
  });
  return (
    <Modal
      open={!!invoice}
      title={invoice ? `I have paid · ${invoice.invoiceNo}` : 'I have paid'}
      onClose={onClose}
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button icon={Upload} loading={send.isPending} disabled={!picked} onClick={() => { setError(null); send.mutate(undefined, { onError: (e) => setError(errorMessage(e, 'Could not send the proof.')) }); }}>Send to school</Button>
        </>
      }
    >
      {invoice && (
        <div className="space-y-3">
          <p className="text-sm text-slate-600 dark:text-slate-300">Upload a clear photo (or PDF) of the paid challan or bank slip. The school checks it and then marks the fee as paid. Until then the fee stays unpaid.</p>
          {error && <Alert>{error}</Alert>}
          <Field label="Photo of the paid challan" required>
            <input ref={file} type="file" accept="image/jpeg,image/png,application/pdf,.jpg,.jpeg,.png,.pdf" onChange={(e) => setPicked(e.target.files?.[0] ?? null)} className="block w-full text-sm" />
          </Field>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Amount paid" hint={`Balance ${invoice.balance}`}><Input inputMode="decimal" value={form.amount} placeholder={String(invoice.balance)} onChange={(e) => setForm({ ...form, amount: e.target.value })} /></Field>
            <Field label="Date paid"><Input type="date" max={today()} value={form.paidOn} onChange={(e) => setForm({ ...form, paidOn: e.target.value })} /></Field>
          </div>
          <Field label="Bank reference / slip no." hint="Optional"><Input value={form.reference} maxLength={100} onChange={(e) => setForm({ ...form, reference: e.target.value })} /></Field>
        </div>
      )}
    </Modal>
  );
}
