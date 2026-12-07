import { CtaSection } from '@/features/marketing/components/CtaSection';
import { Link } from 'react-router';
import { PageIntro } from '@/features/marketing/components/PageParts';
import { PlansSection } from '@/features/marketing/components/PlansSection';
import { SiteLayout } from '@/features/marketing/components/SiteLayout';

/** Plans and prices, with the questions people ask about paying. */
export function PlansPage() {
  return (
    <SiteLayout title="Plans and pricing | Skool EdTech">
      {({ demoHref, openFind, startTrial }) => (
        <>
          <PageIntro kicker="Plans" title="Simple plans, priced in rupees" text="Start with a free trial. Pick the plan that fits the size of your school when you are ready." />
          <PlansSection demoHref={demoHref} onStartTrial={startTrial} />
          <p className="py-10 text-center text-[15px] text-slate-600">Questions about plans or payment? <Link to="/help#faq" className="font-semibold text-primary-700 hover:underline">See the answers in our FAQ</Link>.</p>
          <CtaSection demoHref={demoHref} onFindSchool={openFind} onStartTrial={startTrial} />
        </>
      )}
    </SiteLayout>
  );
}
