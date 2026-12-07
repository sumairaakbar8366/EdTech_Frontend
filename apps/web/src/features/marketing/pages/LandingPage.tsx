import { CtaSection } from '@/features/marketing/components/CtaSection';
import { HeroSection } from '@/features/marketing/components/HeroSection';
import { HowItWorksSection } from '@/features/marketing/components/HowItWorksSection';
import { MobileAppSection } from '@/features/marketing/components/MobileAppSection';
import { SecuritySection } from '@/features/marketing/components/SecuritySection';
import { SiteLayout } from '@/features/marketing/components/SiteLayout';

const HOME_SECTIONS = [{ id: 'top', label: 'Home' }, { id: 'tour', label: 'How it works' }, { id: 'security', label: 'Security' }, { id: 'app', label: 'Mobile app' }, { id: 'contact', label: 'Get started' }] as const;

/**
 * Home: what it is, how it works, why it is safe, and the phone app. Everything else has its own page
 * (features, plans, help, contact), so this one loads fast.
 */
export function LandingPage() {
  return (
    <SiteLayout title="Skool EdTech: School Management Software in Pakistan | Free Trial" sections={HOME_SECTIONS} guidePrompt>
      {({ demoHref, openFind, startTrial }) => (
        <>
          <HeroSection demoHref={demoHref} onStartTrial={startTrial} />
          <HowItWorksSection />
          <SecuritySection />
          <MobileAppSection />
          <CtaSection demoHref={demoHref} onFindSchool={openFind} onStartTrial={startTrial} />
        </>
      )}
    </SiteLayout>
  );
}
