import { ArrowUp, Mail, MapPin, Phone, Smartphone } from 'lucide-react';
import { planPurchaseHidden } from '@/lib/nativeBridge';
import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router';
import { BrandLockup } from '@/components/brand/BrandLogo';
import { COMPANY_ADDRESS, COMPANY_EMAIL, COMPANY_NAME, COMPANY_PHONE, COMPANY_YOUTUBE_URL, SPONSOR_NAME, SPONSOR_URL } from '@/config/brand';
import { platformOrigin } from '@/config/site';
import { SocialLinks } from '@/features/website/components/SocialLinks';
import type { SiteSettings } from '@/features/website/siteService';

const linkCls = 'inline-block py-0.5 text-[13px] text-[#b4c0cf] transition-colors hover:text-white focus-visible:text-white';

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <nav aria-label={title}>
      <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#e6ebf2]">{title}</h2>
      <ul className="mt-3 space-y-0.5">{children}</ul>
    </nav>
  );
}

/** Round button that appears once the page is scrolled and takes the visitor back to the top. */
function BackToTop() {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 700);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}
      className={`fixed bottom-5 right-4 z-40 grid h-9 w-9 place-items-center rounded-lg bg-brand text-white shadow-depth-2 transition duration-200 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:bottom-6 sm:right-6 ${shown ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'}`}
    >
      <ArrowUp size={17} strokeWidth={2.6} />
    </button>
  );
}

/**
 * The marketing site's footer: who we are, where to go, how to reach us, and the policies.
 * Always dark, and stacked into one column on a phone.
 */
export function LandingFooter({ site, demoHref, onFindSchool }: { site: SiteSettings | undefined; demoHref: string; onFindSchool: () => void }) {
  const email = site?.contactEmail ?? COMPANY_EMAIL;
  const phone = site?.phone ?? COMPANY_PHONE;
  const address = site?.address ?? COMPANY_ADDRESS;
  return (
    <footer id="footer" className="bg-[#1d2a3b] text-[#b4c0cf]">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-9 sm:grid-cols-2 sm:px-8 sm:py-10 lg:grid-cols-[1.5fr_0.9fr_0.9fr_1.3fr] lg:gap-10">
        <div>
          <Link to="/" aria-label="Skool EdTech home"><BrandLockup tone="dark" size="sm" /></Link>
          <p className="mt-4 max-w-sm text-[13px] leading-6 text-[#9fadbe]">
            Skool EdTech is a complete, cloud-based school management system. It connects management, teachers, parents and students through web portals and a mobile app, with admissions, fees, payroll, attendance and results in one place.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <a href="/install.html" aria-label="Get the Android app" title="Get the Android app" className="grid h-9 w-9 place-items-center rounded-lg bg-white/[0.06] text-[#d5dde8] ring-1 ring-white/10 transition hover:bg-white/15 hover:text-white"><Smartphone size={16} /></a>
            <SocialLinks links={{ ...site, youtubeUrl: site?.youtubeUrl ?? COMPANY_YOUTUBE_URL }} linkClassName="bg-white/[0.07] text-slate-200 ring-white/10 hover:bg-white/15 hover:text-white" />
          </div>
        </div>

        <Column title="Product">
          <li><Link className={linkCls} to="/#tour">How it works</Link></li>
          <li><Link className={linkCls} to="/features">Features</Link></li>
          <li><Link className={linkCls} to="/security">Security</Link></li>
          {!planPurchaseHidden() && <li><Link className={linkCls} to="/plans">Plans &amp; pricing</Link></li>}
          <li><Link className={linkCls} to="/scholarships">Scholarships</Link></li>
          <li><Link className={linkCls} to="/#app">Mobile app</Link></li>
          <li><Link className={linkCls} to="/help">Help &amp; videos</Link></li>
          <li><Link className={linkCls} to="/guide">User guide</Link></li>
        </Column>

        <Column title="Company">
          <li><Link className={linkCls} to="/register">Register your school</Link></li>
          <li><Link className={linkCls} to="/login">Sign in</Link></li>
          <li><button type="button" className={`${linkCls} text-left`} onClick={onFindSchool}>Find your school</button></li>
          <li><Link className={linkCls} to="/contact">Contact us</Link></li>
          <li><a className={linkCls} href={demoHref}>Request a demo</a></li>
          <li><a className={linkCls} href="/install.html">Get the Android app</a></li>
          <li><a className={linkCls} href={platformOrigin()}>Platform console</a></li>
        </Column>

        <div>
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#e6ebf2]">Get in touch</h2>
          <ul className="mt-3 space-y-3.5">
            <li className="flex items-center gap-2.5">
              <Phone size={15} className="shrink-0 text-[#8fb0d6]" aria-hidden />
              <a href={`tel:${phone.replace(/\s/g, '')}`} className="text-sm text-[#e6ebf2] hover:underline">{phone}</a>
            </li>
            {email && (
              <li className="flex items-center gap-2.5">
                <Mail size={15} className="shrink-0 text-[#8fb0d6]" aria-hidden />
                <a href={`mailto:${email}`} className="min-w-0 break-all text-sm text-[#e6ebf2] hover:underline">{email}</a>
              </li>
            )}
            <li className="flex gap-2.5">
              <MapPin size={15} className="mt-0.5 shrink-0 text-[#8fb0d6]" aria-hidden />
              <address className="text-[13px] not-italic leading-6 text-[#b4c0cf]">{address}</address>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 pl-5 pr-16 py-4 text-xs text-[#8c9aac] sm:px-8 md:flex-row md:items-center md:justify-between md:pr-20">
          <p>© {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved. · Powered by <a href={SPONSOR_URL} target="_blank" rel="noopener" className="font-medium text-[#c9d3df] hover:text-white">{SPONSOR_NAME}</a></p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            <li><Link to="/privacy" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-white">Terms &amp; Conditions</Link></li>
            <li><Link to="/refund" className="hover:text-white">Refund &amp; Cancellation</Link></li>
            <li><Link to="/service-policy" className="hover:text-white">Service Delivery</Link></li>
            <li><Link to="/delete-account" className="hover:text-white">Delete your account</Link></li>
          </ul>
        </div>
      </div>
      <BackToTop />
    </footer>
  );
}
