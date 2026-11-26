import { useSiteScale } from '@/features/marketing/hooks/useSiteScale';
import { MotionConfig } from 'motion/react';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { CONTACT_EMAIL } from '@/config/site';
import { CtaSection } from '@/features/marketing/components/CtaSection';
import { FeatureSlideshow } from '@/features/marketing/components/FeatureSlideshow';
import { FindSchoolModal } from '@/features/marketing/components/FindSchoolModal';
import { HeroSection } from '@/features/marketing/components/HeroSection';
import { HowItWorksSection } from '@/features/marketing/components/HowItWorksSection';
import { RoleGuidesSection } from '@/features/marketing/components/RoleGuidesSection';
import { LandingFooter } from '@/features/marketing/components/LandingFooter';
import { LandingHeader } from '@/features/marketing/components/LandingHeader';
import { MetricsSection } from '@/features/marketing/components/MetricsSection';
import { MobileAppSection } from '@/features/marketing/components/MobileAppSection';
import { ModulesSection } from '@/features/marketing/components/ModulesSection';
import { PlansSection } from '@/features/marketing/components/PlansSection';
import { LatestPosts } from '@/features/marketing/components/LatestPosts';
import { RolesSection } from '@/features/marketing/components/RolesSection';
import { SectionNav } from '@/features/marketing/components/SectionNav';
import { SpecialFeaturesSection } from '@/features/marketing/components/SpecialFeaturesSection';
import { usePublicSiteSettings } from '@/features/website/siteService';
import { PRODUCT_NAME } from '@/config/brand';

const demoHref = (email: string) => `mailto:${email}?subject=${encodeURIComponent(`${PRODUCT_NAME} demo request`)}`;

/**
 * Marketing site: a slide-style sequence of full sections (hero → features → dashboards → modules →
 * numbers → plans → call to action) with pointer parallax and scroll-driven reveals.
 * All motion respects the visitor's reduced-motion setting.
 */
export function LandingPage() {
  useSiteScale();
  const [findOpen, setFindOpen] = useState(false);
  const openFind = () => setFindOpen(true);
  // A free trial starts with registering the school: its identity and details are checked first.
  const navigate = useNavigate();
  const openTrial = () => navigate('/register');
  // Contact details and social accounts come from the owner's console (Public site).
  const site = usePublicSiteSettings().data;
  const DEMO_HREF = demoHref(site?.contactEmail ?? CONTACT_EMAIL);
  return (
    <MotionConfig reducedMotion="user">
      <div className="landing min-h-dvh bg-[var(--page-bg)] text-[#14213d] dark:text-[#e5e9f2]">
        <LandingHeader />
        <SectionNav />
        <main>
          <HeroSection demoHref={DEMO_HREF} onStartTrial={openTrial} />
          <HowItWorksSection />
          <RoleGuidesSection />
          <FeatureSlideshow />
          <RolesSection />
          <ModulesSection />
          <MobileAppSection />
          <SpecialFeaturesSection />
          <MetricsSection />
          <LatestPosts />
          <PlansSection demoHref={DEMO_HREF} onStartTrial={openTrial} />
          <CtaSection demoHref={DEMO_HREF} onFindSchool={openFind} onStartTrial={openTrial} />
        </main>
        <FindSchoolModal open={findOpen} onClose={() => setFindOpen(false)} />
      </div>
      {/* Outside .landing on purpose: that class restyles every footer, header and white text inside it. */}
      <LandingFooter site={site} demoHref={DEMO_HREF} onFindSchool={openFind} />
    </MotionConfig>
  );
}
