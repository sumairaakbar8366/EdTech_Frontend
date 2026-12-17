import { CalendarClock, CircleDollarSign, ImageDown, CreditCard, Layers, Percent, Receipt, Tags, TrendingUp, Wallet } from 'lucide-react';
import { useState } from 'react';
import { PageHeader, StatCard, Tabs } from '@/components/ui';
import { InvoiceStatusBar } from '@/features/fees/components/InvoiceStatusBar';
import { CategoriesTab } from '@/features/fees/components/categories/CategoriesTab';
import { ConcessionsTab } from '@/features/fees/components/concessions/ConcessionsTab';
import { InvoicesTab } from '@/features/fees/components/invoices/InvoicesTab';
import { ProofsTab } from '@/features/fees/components/proofs/ProofsTab';
import { PaymentsTab } from '@/features/fees/components/payments/PaymentsTab';
import { StructuresTab } from '@/features/fees/components/structures/StructuresTab';
import { useFeesSummary } from '@/features/fees/hooks/useFees';
import type { InvoiceStatus } from '@/features/fees/types/fee.types';

export type FinanceTab = 'invoices' | 'proofs' | 'payments' | 'structures' | 'concessions' | 'categories';

const TABS = [
  { id: 'invoices' as const, label: 'Invoices', icon: Receipt },
  { id: 'proofs' as const, label: 'Payment proofs', icon: ImageDown },
  { id: 'payments' as const, label: 'Payments', icon: CreditCard },
  { id: 'structures' as const, label: 'Fee structures', icon: Layers },
  { id: 'concessions' as const, label: 'Concessions', icon: Percent },
  { id: 'categories' as const, label: 'Categories', icon: Tags },
];

/**
 * Fees & finance workspace (page 8) for admins and accounts. The accounts menu's separate
 * entries (Pending Fees, Overdue Fees, Discounts…) open it on the matching tab and filter.
 */
export function FinancePage({
  canEdit,
  initialTab = 'invoices',
  invoiceStatus = '',
  concessionFocus = 'all',
  title = 'Fees & Finance',
  sub = 'Fee structures, invoices, payments, receipts and concessions',
}: {
  title?: string;
  sub?: string;
  canEdit: boolean;
  initialTab?: FinanceTab;
  invoiceStatus?: '' | InvoiceStatus;
  concessionFocus?: 'all' | 'discounts' | 'scholarships';
}) {
  const [tab, setTab] = useState<FinanceTab>(initialTab);
  const summary = useFeesSummary();
  const s = summary.data;
  const counts = s?.byStatus ?? {};
  const totalInvoices = Object.values(counts).reduce((a, b) => a + (b ?? 0), 0);

  return (
    <div>
      <PageHeader title={title} sub={sub} icon={Wallet} tone="amber" />

      <div className="stagger mb-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <StatCard label="Outstanding" value={s ? Number(s.outstanding) : '–'} icon={CircleDollarSign} tone="amber" hint={s?.currency} />
        <StatCard label="Collected this month" value={s ? Number(s.collectedThisMonth) : '–'} icon={TrendingUp} tone="emerald" hint={s?.currency} />
        <StatCard label="Overdue invoices" value={s?.overdueInvoices ?? '–'} icon={CalendarClock} tone="rose" />
        <StatCard label="Invoices issued" value={s ? totalInvoices : '–'} icon={Receipt} tone="primary" />
      </div>

      <InvoiceStatusBar counts={counts} className="mb-6" />

      <Tabs tabs={canEdit ? TABS : TABS.filter((t) => t.id !== 'proofs')} value={tab} onChange={setTab} />
      {tab === 'invoices' && <InvoicesTab canEdit={canEdit} initialStatus={invoiceStatus} />}
      {tab === 'proofs' && <ProofsTab canEdit={canEdit} />}
      {tab === 'payments' && <PaymentsTab canEdit={canEdit} />}
      {tab === 'structures' && <StructuresTab canEdit={canEdit} />}
      {tab === 'concessions' && <ConcessionsTab canEdit={canEdit} focus={concessionFocus} />}
      {tab === 'categories' && <CategoriesTab canEdit={canEdit} />}
    </div>
  );
}
