import { useQuery } from '@tanstack/react-query';
import { CalendarClock } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Alert, Button, Card, Field, Input, Select } from '@/components/ui';
import { trialParts, trialText, UNIT_DAYS, type TrialUnit } from '@/lib/discount';
import { errorMessage } from '@/lib/errors';
import { onSubmit } from '@/lib/forms';
import { useAction } from '@/lib/hooks/useAction';
import { api } from '@/services/api/http';

const KEY = ['platform', 'billing-settings'] as const;

/**
 * How long a new school's free trial lasts: a number of days, weeks or months, set here. Empty means "by the size of the school"
 * (the bands under Registrations). The trial can still be changed for one school when its application is approved.
 */
export function TrialLengthCard() {
  const q = useQuery({ queryKey: KEY, queryFn: () => api<{ defaultTrialDays: number | null }>('/platform/billing-settings') });
  const current = q.data?.defaultTrialDays ?? null;
  const [value, setValue] = useState('');
  const [unit, setUnit] = useState<TrialUnit>('months');
  useEffect(() => {
    if (q.data === undefined) return;
    if (current === null) { setValue(''); return; }
    const p = trialParts(current);
    setValue(String(p.value));
    setUnit(p.unit);
  }, [q.data, current]);
  const days = value.trim() === '' ? null : Math.round(Number(value) * UNIT_DAYS[unit]);
  const bad = days !== null && (!Number.isFinite(days) || days < 1 || days > 730);
  const save = useAction((d: number | null) => api('/platform/billing-settings', { method: 'PUT', body: { defaultTrialDays: d } }), { success: 'Trial length saved', invalidate: [KEY as unknown as readonly string[]], toastErrors: false });
  return (
    <Card title="Free trial length" icon={CalendarClock} tone="amber" padded className="mb-5">
      <p className="mb-3 text-sm text-slate-600 dark:text-slate-300">
        How long a newly approved school can use everything for free. {current === null ? 'Right now it depends on the size of the school.' : <>Right now every new school gets <b>{trialText(current)}</b> ({current} days).</>}
      </p>
      <form onSubmit={onSubmit(() => !bad && save.mutate(days))} className="flex flex-wrap items-end gap-3">
        <div className="w-28"><Field label="Length"><Input type="number" min={1} step={1} value={value} onChange={(e) => setValue(e.target.value)} placeholder="e.g. 3" /></Field></div>
        <div className="w-36"><Field label="Unit"><Select value={unit} onChange={(e) => setUnit(e.target.value as TrialUnit)}><option value="days">Days</option><option value="weeks">Weeks</option><option value="months">Months</option></Select></Field></div>
        <Button type="submit" loading={save.isPending} disabled={bad || days === current}>Save</Button>
        {current !== null && <Button type="button" variant="secondary" onClick={() => save.mutate(null)} loading={save.isPending}>Use school size instead</Button>}
        {days !== null && !bad && <span className="pb-2 text-sm text-slate-500">= {days} days</span>}
      </form>
      {bad && <div className="mt-3"><Alert>Choose between 1 day and 2 years.</Alert></div>}
      {save.error && <div className="mt-3"><Alert>{errorMessage(save.error, 'Could not save the trial length.')}</Alert></div>}
      <p className="mt-3 text-xs text-slate-500">A month counts as 30 days. You can still give one school a different trial when you approve its application.</p>
    </Card>
  );
}
