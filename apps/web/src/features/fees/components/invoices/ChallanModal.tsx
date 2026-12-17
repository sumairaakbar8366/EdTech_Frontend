import { Printer } from 'lucide-react';
import { Alert, Button, Modal, Spinner } from '@/components/ui';
import { useChallan } from '@/features/fees/hooks/useFees';
import { balanceOf, money, studentName } from '@/features/fees/utils/fee.utils';
import { formatDate } from '@/lib/format';

const COPIES = ['Bank copy', 'School copy', 'Student copy'] as const;

/**
 * Fee challan: pay the balance at the bank (or to the school), keep the student copy. Accounts then
 * marks the invoice paid and the status updates for the parent. Print it, or choose "Save as PDF" in
 * the print window to download it.
 */
export function ChallanModal({ invoiceId, onClose }: { invoiceId: string | null; onClose: () => void }) {
  const challan = useChallan(invoiceId);
  const c = challan.data;

  return (
    <Modal
      open={!!invoiceId}
      title="Fee challan"
      onClose={onClose}
      size="lg"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>Close</Button>
          <Button icon={Printer} disabled={!c} onClick={() => window.print()}>Print / Save as PDF</Button>
        </>
      }
    >
      {challan.isLoading && <Spinner />}
      {challan.error && <Alert>Could not load this challan.</Alert>}
      {c && (
        <div className="print-area space-y-4 text-slate-800 dark:text-slate-100">
          {COPIES.map((copy) => {
            const inv = c.invoice;
            const due = balanceOf(inv);
            return (
              <div key={copy} className="space-y-2 border-b-2 border-dashed border-slate-400 pb-4 last:border-b-0 [break-inside:avoid]">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-display text-lg font-bold uppercase tracking-wide">{c.school}</div>
                    <div className="text-xs text-slate-500">Fee challan · {inv.academicYear.name}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-display text-base font-bold tabular-nums">{inv.invoiceNo}</div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">{copy}</div>
                  </div>
                </div>
                <dl className="grid grid-cols-2 gap-x-4 gap-y-0.5 text-sm sm:grid-cols-4">
                  <dt className="text-slate-500">Student</dt><dd className="font-semibold">{studentName(inv.student)}</dd>
                  <dt className="text-slate-500">Admission no.</dt><dd className="tabular-nums">{inv.student.admissionNo}</dd>
                  {c.section && (<><dt className="text-slate-500">Class</dt><dd>{c.section.schoolClass.name} · {c.section.name}</dd></>)}
                  <dt className="text-slate-500">Period</dt><dd>{inv.periodLabel}</dd>
                  <dt className="text-slate-500">Issued</dt><dd>{formatDate(inv.issueDate)}</dd>
                  <dt className="text-slate-500">Due date</dt><dd className="font-semibold">{formatDate(inv.dueDate)}</dd>
                </dl>
                <table className="w-full text-sm">
                  <tbody className="divide-y divide-slate-200/70 dark:divide-white/5">
                    {inv.items.map((it) => (
                      <tr key={it.id}>
                        <td className="py-1">{it.description}</td>
                        <td className="py-1 text-right tabular-nums">{money(it.net, c.currency)}</td>
                      </tr>
                    ))}
                    {Number(inv.amountPaid) > 0 && (
                      <tr><td className="py-1 text-slate-500">Already paid</td><td className="py-1 text-right tabular-nums">−{money(inv.amountPaid, c.currency)}</td></tr>
                    )}
                  </tbody>
                </table>
                <div className="flex items-center justify-between rounded-lg bg-primary-500/10 px-3 py-2">
                  <span className="text-sm font-bold uppercase tracking-wider">Amount to pay</span>
                  <span className="font-display text-xl font-bold tabular-nums">{money(String(due), c.currency)}</span>
                </div>
                <div className="text-xs">
                  <div className="font-bold uppercase tracking-wider text-slate-500">Pay at</div>
                  <p className="whitespace-pre-wrap">{c.instructions ?? 'Pay at the school office. Ask the accounts office for the payment details.'}</p>
                </div>
                <p className="text-[11px] text-slate-500">Bring the bank-stamped copy to the school accounts office. Your fee shows as paid once Accounts records it.</p>
              </div>
            );
          })}
        </div>
      )}
    </Modal>
  );
}
