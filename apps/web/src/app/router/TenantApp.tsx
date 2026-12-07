import { Ban, CloudOff, SearchX } from 'lucide-react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import { platformRouteTree } from '@/app/router/PlatformRoutes';
import { schoolRouteTree } from '@/app/router/SchoolRoutes';
import { Backdrop } from '@/components/effects/Backdrop';
import { FullPageMessage } from '@/components/ui';
import { AuthProvider, useAuth } from '@/features/auth/AuthProvider';
import { useEffect, useState } from 'react';
import { ChangePasswordPage } from '@/features/auth/pages/ChangePasswordPage';
import { ForgotPasswordPage, ForgotUserIdPage, ResetPasswordPage, VerifyEmailPage } from '@/features/auth/pages/RecoveryPages';
import { WelcomePage } from '@/features/auth/pages/WelcomePage';
import { OpenLinkPage } from '@/features/auth/pages/OpenLinkPage';
import { LoginPage } from '@/features/auth/pages/LoginPage';
import { SchoolSitePage } from '@/features/website/pages/SchoolSitePage';
import { AdmissionApplyPage } from '@/features/website/pages/AdmissionApplyPage';
import { RequestAccessPage } from '@/features/access/RequestAccessPage';
import { useTenant } from '@/features/tenancy/useTenant';
import { ApiError } from '@/services/api/http';
import { marketingOrigin } from '@/config/site';
import { applyBrandTheme } from '@/lib/brandTheme';
import type { Tenant } from '@/types/session';

/** The owner console has no sign-in page of its own: it uses the main /login. */
function ToMainLogin() {
  useEffect(() => window.location.replace(`${marketingOrigin()}/login`), []);
  return <><Backdrop /><FullPageMessage title="Opening sign-in…" /></>;
}

/**
 * A school's app or the platform console. On the main domain it lives under a path (`basename`:
 * /<slug> or /console); on a school's own domain at the root.
 */
export function TenantApp({ basename }: { basename: string }) {
  const tenant = useTenant();
  // The school's own colours restyle the whole app (sign-in, sidebar, dashboards, buttons) in both themes.
  const branding = tenant.data?.kind === 'school' ? tenant.data.school.branding : null;
  const primary = branding?.primaryColor ?? null;
  const accent = branding?.secondaryColor ?? null;
  useEffect(() => {
    applyBrandTheme(primary, accent);
    return () => applyBrandTheme(null);
  }, [primary, accent]);
  if (tenant.isLoading) return <><Backdrop /><FullPageMessage title="Loading…" /></>;
  if (tenant.error || !tenant.data) {
    const status = tenant.error instanceof ApiError ? tenant.error.status : 0;
    return (
      <>
        <Backdrop />
        {status === 404 ? (
          <FullPageMessage title="School not found" icon={SearchX}>Check the address and try again.</FullPageMessage>
        ) : status === 403 ? (
          <FullPageMessage title="Account suspended" icon={Ban}>This school's account is suspended. Please contact support.</FullPageMessage>
        ) : (
          <FullPageMessage title="Service unavailable" icon={CloudOff}>Please try again shortly.</FullPageMessage>
        )}
      </>
    );
  }
  return (
    <AuthProvider>
      <BrowserRouter basename={basename}>
        <SignedInRoutes tenant={tenant.data} />
      </BrowserRouter>
    </AuthProvider>
  );
}

/** Students may postpone confirming an email (many young students have none); others may not. */
const SKIP_KEY = 'schoolerp.skipEmailVerification';

/** Only a student without an email of their own (they sign in with their User ID) may skip; the API enforces the same. */
const studentWithoutEmail = (me: { user: { email: string | null }; roles: { key: string }[] }) => !me.user.email && me.roles.every((r) => r.key === 'student');

function SignedInRoutes({ tenant }: { tenant: Tenant }) {
  const { me, isLoading } = useAuth();
  const [skipped, setSkipped] = useState(() => {
    try { return sessionStorage.getItem(SKIP_KEY) === '1'; } catch { return false; }
  });
  if (isLoading) return <><Backdrop /><FullPageMessage title="Loading…" /></>;
  const brandColor = tenant.kind === 'school' ? tenant.school.branding?.primaryColor ?? null : null;
  return (
    <Routes>
      {/* A school's address is its public website; the console opens its dashboard (or the main /login). */}
      <Route path="/" element={tenant.kind === 'school' ? <SchoolSitePage /> : me ? <Navigate to="/dashboard" replace /> : <ToMainLogin />} />
      {/* The website's "Apply now": the school's own admission form, open to everyone. */}
      {tenant.kind === 'school' && <Route path="/apply" element={<AdmissionApplyPage />} />}
      {/* Asking the school for a login: email proof, then the administrator decides. */}
      {tenant.kind === 'school' && <Route path="/request-access" element={<RequestAccessPage slug={tenant.school.slug} />} />}
      <Route path="/login" element={tenant.kind === 'school' ? <LoginPage tenant={tenant} /> : me ? <Navigate to="/dashboard" replace /> : <ToMainLogin />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage tenant={tenant} />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
      {tenant.kind === 'school' && <Route path="/forgot-user-id" element={<ForgotUserIdPage />} />}
      {/* A sign-in made on the main /login (or at sign-up) continues here with a one-time ticket. */}
      <Route path="/welcome" element={<WelcomePage />} />
      {tenant.kind === 'school' && <Route path="/open" element={<OpenLinkPage />} />}
      {!me ? (
        <Route path="*" element={<Navigate to="/login" replace />} />
      ) : me.scope === 'platform' ? (
        me.admin.mustChangePassword ? (
          // A temporary password must be replaced before the console opens (the API enforces it too).
          <Route path="*" element={<ChangePasswordPage />} />
        ) : (
          platformRouteTree(me)
        )
      ) : me.user.mustChangePassword ? (
        // An administrator-issued password must be replaced before anything else (the API enforces it too).
        <Route path="*" element={<ChangePasswordPage />} />
      ) : !me.user.emailVerified && !me.support && !(skipped && studentWithoutEmail(me)) ? (
        // Then they confirm their own email (OTP), which "forgot password" relies on.
        <Route
          path="*"
          element={
            <VerifyEmailPage
              optional={studentWithoutEmail(me)}
              onSkip={() => {
                try { sessionStorage.setItem(SKIP_KEY, '1'); } catch { /* private mode */ }
                setSkipped(true);
              }}
            />
          }
        />
      ) : (
        schoolRouteTree(me, brandColor)
      )}
    </Routes>
  );
}
