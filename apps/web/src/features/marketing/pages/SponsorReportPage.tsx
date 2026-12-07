import { Printer } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useParams } from 'react-router';
import { useForcedLightTheme } from '@/app/providers/ThemeProvider';
import { Button } from '@/components/ui';
import { useSiteScale } from '@/features/marketing/hooks/useSiteScale';
import { ImpactReportView } from '@/features/sponsorship/ImpactReportView';
import { publicScholarshipService } from '@/features/sponsorship/openScholarships';

/** A sponsor's private impact report, opened with the link the owner gave them. */
export function SponsorReportPage() {
  useSiteScale();
  useForcedLightTheme();
  const { token = '' } = useParams();
  const q = useQuery({ queryKey: ['public', 'sponsor-report', token], queryFn: () => publicScholarshipService.report(token), retry: false });
  useEffect(() => { document.title = q.data ? `${q.data.sponsor.name}: impact report | Skool EdTech` : 'Impact report | Skool EdTech'; }, [q.data]);
  return (
    <div className="min-h-dvh bg-slate-50">
      <main className="mx-auto max-w-4xl px-4 py-8 sm:py-10">
        {q.isLoading && <p className="text-slate-500" role="status">Loading…</p>}
        {q.isError && <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center"><h1 className="!m-0 text-2xl font-bold">This link is not valid</h1><p className="mt-2 text-slate-600">It may have been replaced. Please ask the Skool EdTech team for the current link.</p></div>}
        {q.data && <><div className="mb-4 flex justify-end print:hidden"><Button variant="secondary" icon={Printer} onClick={() => window.print()}>Print or save as PDF</Button></div><div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 print:border-0 print:shadow-none"><ImpactReportView r={q.data} /></div></>}
      </main>
    </div>
  );
}
