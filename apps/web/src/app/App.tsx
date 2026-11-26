import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigationType } from 'react-router';
import { TenantApp } from '@/app/router/TenantApp';
import { appLocation } from '@/config/site';
import { MainLoginPage } from '@/features/auth/pages/MainLoginPage';
import { SsoCallbackPage, SsoStartPage } from '@/features/auth/pages/SsoPages';
import { RegisterSchoolPage } from '@/features/registration/RegisterSchoolPage';
import { ScholarshipOfferPage } from '@/features/sponsorship/ScholarshipOfferPage';
import { CheckoutPage } from '@/features/marketing/pages/CheckoutPage';
import { LandingPage } from '@/features/marketing/pages/LandingPage';
import { GuidePage } from '@/features/marketing/pages/GuidePage';
import { LegalPage } from '@/features/marketing/pages/LegalPage';
import { WatchPage } from '@/features/marketing/pages/WatchPage';
import { TourPage } from '@/features/marketing/pages/TourPage';
import { setApiBase } from '@/services/api/http';

/** A page opened by a link starts at its top (not where the page before was scrolled to); Back keeps its place. */
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const type = useNavigationType();
  useEffect(() => {
    if (!hash && type !== 'POP') window.scrollTo(0, 0);
  }, [pathname, hash, type]);
  return null;
}

/**
 * The address decides the app (see config/site.ts): the public site and the single /login, the
 * owner console at /console/…, a school at /<slug>/…, or a school on its own domain.
 */
export function App() {
  const where = appLocation();
  if (where.app !== 'site') {
    setApiBase(where.apiBase);
    return <TenantApp basename={where.basename} />;
  }
  setApiBase('/api');
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        {/* One sign-in for the owner and every school; it continues in the right dashboard. */}
        <Route path="/login" element={<MainLoginPage />} />
        {/* How it works: the walkthrough video and the written user guide. */}
        <Route path="/tour" element={<TourPage />} />
        <Route path="/watch/:id" element={<WatchPage />} />
        <Route path="/guide" element={<GuidePage />} />
        <Route path="/privacy" element={<LegalPage kind="privacy" />} />
        <Route path="/terms" element={<LegalPage kind="terms" />} />
        <Route path="/refund" element={<LegalPage kind="refund" />} />
        <Route path="/service-policy" element={<LegalPage kind="service" />} />
        {/* Applying to join: the owner's team verifies the application by hand, then approves it. */}
        <Route path="/register" element={<RegisterSchoolPage />} />
        <Route path="/access" element={<Navigate to="/login" replace />} />
        <Route path="/signup" element={<Navigate to="/register" replace />} />
        {/* A scholarship offer: the private page a school opens from the email. */}
        <Route path="/scholarship/:token" element={<ScholarshipOfferPage />} />
        {/* "Continue with Google": the Google round trip always runs on the main site. */}
        <Route path="/sso/start" element={<SsoStartPage />} />
        <Route path="/sso/callback" element={<SsoCallbackPage />} />
        {/* The payment gateway's checkout (the built-in test gateway lives here). */}
        <Route path="/pay/:token" element={<CheckoutPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
