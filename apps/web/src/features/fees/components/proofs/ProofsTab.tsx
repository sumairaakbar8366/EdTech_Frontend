import { Check, Eye, X } from 'lucide-react';
import { useState } from 'react';
import { Badge, Button, Card, EmptyState, Field, Modal, Spinner, TextArea } from '@/components/ui';
import { useFeesAction, useProofs } from '@/features/fees/hooks/useFees';
import { feeService } from '@/features/fees/services/feeService';
import type { FeeProof } from '@/features/fees/types/fee.types';
import { money } from '@/features/fees/utils/fee.utils';
import { formatDate } from '@/lib/format';
import { ImageDown } from 'lucide-react';

/** Payment proofs sent by parents: look at the photo, then confirm (records the payment) or reject. */
export function ProofsTab({ canEdit }: { canEdit: boolean }) {
  const [status, setStatus] = useState<'pending' | 'approved' | 'rejected'>('pending');
  const proofs = useProofs({ status });
  const [view, setView] = useState<{ proof: FeeProof; url: string } | null>(null);
  const [rejecting, setRejecting] = useState<FeeProof | null>(null);
  const [note, setNote] = useState('');
  const approve = useFeesAction((p: FeeProof) => feeService.approveProof(p.id), { success: 'Payment recorded; the fee is updated', onDone: () => setView(null) });
  const reject = useFeesAction(() => feeService.rejectProof(rejecting!.id, note), { success: 'Proof rejected; the parent is told', onDone: () => { setRejecting(null); setNote(''); setView(null); } });
  const open = async (proof: FeeProof) => setView({ proof, url: await feeService.proofFile(proof.id) });

  return (
    <Card title="Payment proofs" icon={ImageDown} tone="emerald" padded={false} actions={
      <div className="flex gap-1">
        {(['pending', 'approved', 'rejected'] as const).map((s) => (
          <button key={s} onClick={() => setStatus(s)} className={`rounded-full px-3 py-1 text-sm font-semibold capitalize ${status === s ? 'bg-brand text-white' : 'surface'}`}>{s}</button>
        ))}
      </div>
    }>
      {proofs.isLoading && <Spinner />}
      {proofs.data?.length === 0 && <EmptyState icon={ImageDown} title={`No ${status} proofs`} tone="emerald">When a parent uploads a paid challan it appears here.</EmptyState>}
      <ul className="divide-y divide-slate-200/70 dark:divide-white/5">
        {proofs.data?.map((p) => (
          <li key={p.id} className="flex flex-wrap items-center gap-3 px-5 py-3">
            <div className="min-w-0 flex-1">
              <div className="font-semibold">{p.invoice.student.firstName} {p.invoice.student.lastName} <span className="text-sm font-normal text-slate-500">· {p.invoice.student.admissionNo}</span></div>
              <div className="text-sm text-slate-500">{p.invoice.invoiceNo} · {p.invoice.periodLabel} · paid on {formatDate(p.paidOn)}{p.reference ? ` · ref ${p.reference}` : ''}</div>
              {p.decisionNote && <div className="text-sm text-rose-600">{p.decisionNote}</div>}
            </div>
            <Badge tone={p.status === 'approved' ? 'emerald' : p.status === 'rejected' ? 'rose' : 'amber'}>{p.status}</Badge>
            <span className="font-semibold tabular-nums">{money(p.amount)}</span>
            <Button variant="secondary" icon={Eye} onClick={() => void open(p)}>View</Button>
          </li>
        ))}
      </ul>
      <Modal
        open={!!view}
        title={view ? `Proof · ${view.proof.invoice.invoiceNo}` : 'Proof'}
        onClose={() => setView(null)}
        size="lg"
        footer={view?.proof.status === 'pending' && canEdit ? (
          <>
            <Button variant="danger" icon={X} onClick={() => setRejecting(view.proof)}>Reject</Button>
            <Button icon={Check} loading={approve.isPending} onClick={() => approve.mutate(view.proof)}>Confirm payment of {money(view.proof.amount)}</Button>
          </>
        ) : undefined}
      >
        {view && (view.proof.fileMime === 'application/pdf'
          ? <iframe title="Payment proof" src={view.url} className="h-[60vh] w-full rounded-lg" />
          : <img src={view.url} alt="Payment proof" className="mx-auto max-h-[60vh] rounded-lg" />)}
      </Modal>
      <Modal open={!!rejecting} title="Reject this proof" onClose={() => setRejecting(null)} footer={<><Button variant="secondary" onClick={() => setRejecting(null)}>Back</Button><Button variant="danger" loading={reject.isPending} disabled={!note.trim()} onClick={() => reject.mutate(undefined)}>Reject</Button></>}>
        <Field label="Reason (the parent sees this)"><TextArea value={note} maxLength={300} onChange={(e) => setNote(e.target.value)} /></Field>
      </Modal>
    </Card>
  );
}
