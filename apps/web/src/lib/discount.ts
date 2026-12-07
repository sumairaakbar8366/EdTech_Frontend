/** A plan's discount, as the owner sets it and as a school sees it. Pure. */

export interface DiscountFields { percent: number; label: string | null; endsAt: string | null }

/** Is a percentage-off still running today (it has not passed its last day)? */
export function discountRunning(percent: number, endsAt: string | null, now = new Date()): boolean {
  return percent > 0 && (!endsAt || new Date(endsAt).getTime() >= now.getTime());
}

/** 20% off 5,000 = 4,000. */
export function afterDiscount(price: number, percent: number): number {
  return Math.round(price * (100 - percent)) / 100;
}

/** The last day, as the owner picked it (a Pakistan calendar date): "2026-12-31". */
export function pktDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-CA', { timeZone: 'Asia/Karachi' });
}

/** "until 31 Dec 2026" */
export function untilLabel(iso: string): string {
  return `until ${new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Karachi' })}`;
}

/** A trial length typed as a number of days, weeks or months, in days (a month is 30 days). */
export const UNIT_DAYS = { days: 1, weeks: 7, months: 30 } as const;
export type TrialUnit = keyof typeof UNIT_DAYS;

/** 90 days reads best as "3 months"; 14 days as "2 weeks"; 10 days as "10 days". */
export function trialParts(days: number): { value: number; unit: TrialUnit } {
  if (days % 30 === 0) return { value: days / 30, unit: 'months' };
  if (days % 7 === 0) return { value: days / 7, unit: 'weeks' };
  return { value: days, unit: 'days' };
}

export function trialText(days: number): string {
  const { value, unit } = trialParts(days);
  return `${value} ${value === 1 ? unit.slice(0, -1) : unit}`;
}
