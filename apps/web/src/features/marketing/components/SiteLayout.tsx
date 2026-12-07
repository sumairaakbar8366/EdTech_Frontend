import { MotionConfig } from 'motion/react';
import { useEffect, useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router';
import { PRODUCT_NAME } from '@/config/brand';
import { CONTACT_EMAIL } from '@/config/site';
import { GuidePrompt } from '@/features/marketing/components/GuidePrompt';
import { HelpAssistant } from '@/features/marketing/components/HelpAssistant';
import { FindSchoolModal } from '@/features/marketing/components/FindSchoolModal';
import { LandingFooter } from '@/features/marketing/components/LandingFooter';
import { SectionNav } from '@/features/marketing/components/SectionNav';
import { SiteHeader } from '@/features/marketing/components/SiteHeader';
import { useSiteScale } from '@/features/marketing/hooks/useSiteScale';
import { usePublicSiteSettings } from '@/features/website/siteService';

export interface SiteCtx { demoHref: string; openFind: () => void; startTrial: () => void }

/** What every marketing page shares: the header, the footer, and what the buttons do. */
export function SiteLayout({ title, sections, guidePrompt, children }: { title: string; sections?: readonly { id: string; label: string }[]; guidePrompt?: boolean; children: (ctx: SiteCtx) => ReactNode }) {
  useSiteScale();
  const [findOpen, setFindOpen] = useState(false);
  const navigate = useNavigate();
  const site = usePublicSiteSettings().data;
  useEffect(() => { document.title = title; }, [title]);
  const demoHref = `mailto:${site?.contactEmail ?? CONTACT_EMAIL}?subject=${encodeURIComponent(`${PRODUCT_NAME} demo request`)}`;
  const ctx: SiteCtx = { demoHref, openFind: () => setFindOpen(true), startTrial: () => navigate('/register') };
  return (
    <MotionConfig reducedMotion="user">
      <div className="landing min-h-dvh bg-[var(--page-bg)] text-[#14213d] dark:text-[#e5e9f2]">
        <SiteHeader />
        {sections && <SectionNav sections={sections} />}
        <main>{children(ctx)}</main>
        <FindSchoolModal open={findOpen} onClose={() => setFindOpen(false)} />
      </div>
      {/* Outside .landing on purpose: that class restyles every footer, header and white text inside it. */}
      <LandingFooter site={site} demoHref={demoHref} onFindSchool={() => setFindOpen(true)} />
      {/* Also outside .landing, for the same reason. */}
      <HelpAssistant />
      {guidePrompt && <GuidePrompt />}
    </MotionConfig>
  );
}
