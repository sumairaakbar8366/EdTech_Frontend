import { CtaSection } from '@/features/marketing/components/CtaSection';
import { FeatureSlideshow } from '@/features/marketing/components/FeatureSlideshow';
import { LatestPosts } from '@/features/marketing/components/LatestPosts';
import { MetricsSection } from '@/features/marketing/components/MetricsSection';
import { ModulesSection } from '@/features/marketing/components/ModulesSection';
import { PageIntro } from '@/features/marketing/components/PageParts';
import { RolesSection } from '@/features/marketing/components/RolesSection';
import { SiteLayout } from '@/features/marketing/components/SiteLayout';
import { SpecialFeaturesSection } from '@/features/marketing/components/SpecialFeaturesSection';

const SECTIONS = [{ id: 'top', label: 'Features' }, { id: 'features', label: 'Highlights' }, { id: 'roles', label: 'Dashboards' }, { id: 'modules', label: 'Modules' }, { id: 'special', label: 'Why us' }, { id: 'numbers', label: 'At a glance' }] as const;

/** Everything the system does: highlights, a dashboard for every role, every module, and what is special. */
export function FeaturesPage() {
  return (
    <SiteLayout title="Features | Skool EdTech" sections={SECTIONS}>
      {({ demoHref, openFind, startTrial }) => (
        <>
          <div id="top"><PageIntro kicker="Features" title="Everything a school runs on, in one system" text="Admissions to results, fees to payroll, a dashboard for every role, and the extras that make it fit how Pakistani schools really work." /></div>
          <FeatureSlideshow />
          <RolesSection />
          <ModulesSection />
          <SpecialFeaturesSection />
          <MetricsSection />
          <LatestPosts />
          <CtaSection demoHref={demoHref} onFindSchool={openFind} onStartTrial={startTrial} />
        </>
      )}
    </SiteLayout>
  );
}
