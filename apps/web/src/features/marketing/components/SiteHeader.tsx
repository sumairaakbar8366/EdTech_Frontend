import { LogIn, Menu, UserPlus, X } from 'lucide-react';
import { motion, useScroll, useSpring } from 'motion/react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { BrandLockup } from '@/components/brand/BrandLogo';
import { ThemeToggle } from '@/components/shared/ThemeToggle';
import { PRODUCT_NAME } from '@/config/brand';
import { planPurchaseHidden } from '@/lib/nativeBridge';

export const SITE_LINKS: { to: string; label: string }[] = [
  { to: '/', label: 'Home' },
  { to: '/features', label: 'Features' },
  { to: '/security', label: 'Security' },
  { to: '/plans', label: 'Plans' },
  { to: '/scholarships', label: 'Scholarships' },
  { to: '/help', label: 'Help' },
  { to: '/contact', label: 'Contact' },
];

/** The marketing site's header: a link to each page, with a menu on phones. */
export function SiteHeader() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const [menu, setMenu] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setMenu(false), [pathname]);
  const cls = ({ isActive }: { isActive: boolean }) => `relative text-sm font-medium transition-colors hover:text-primary-600 dark:hover:text-white ${isActive ? 'text-slate-900 dark:text-white after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:bg-brand' : 'text-slate-600 dark:text-slate-300'}`;
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-xl dark:border-white/5 dark:bg-[#0b1220]/95">
      <div className="mx-auto flex max-w-7xl min-w-0 items-center gap-2 px-3 py-2.5 sm:gap-8 sm:px-8">
        <Link to="/" className="shrink-0" aria-label={`${PRODUCT_NAME} home`}><BrandLockup size="sm" className="max-[480px]:[&_.truncate]:hidden" /></Link>
        <nav className="hidden flex-1 items-center gap-7 min-[900px]:flex" aria-label="Site">
          {SITE_LINKS.filter((l) => !(l.to === '/plans' && planPurchaseHidden())).map((l) => <NavLink key={l.to} to={l.to} end={l.to === '/'} className={cls}>{l.label}</NavLink>)}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle compact />
          <Link to="/login" aria-label="Sign in" title="Sign in" className="focus-ring inline-flex items-center gap-1.5 rounded-lg px-2 py-2 text-sm font-bold uppercase text-slate-700 hover:bg-slate-500/10 sm:px-3 dark:text-slate-200"><LogIn size={16} /> <span className="hidden min-[480px]:inline">Sign in</span></Link>
          <Link to="/register" aria-label="Register your school" title="Register your school" className="focus-ring inline-flex items-center gap-1.5 rounded-lg bg-brand px-2 py-2 text-sm font-bold uppercase text-white shadow-glow hover:brightness-110 sm:px-3"><UserPlus size={16} /> <span className="hidden min-[380px]:inline">Register</span></Link>
          <button type="button" onClick={() => setMenu((m) => !m)} aria-expanded={menu} aria-label={menu ? 'Close menu' : 'Open menu'} className="focus-ring grid h-9 w-9 place-items-center rounded-lg text-slate-700 hover:bg-slate-500/10 min-[900px]:hidden dark:text-slate-200">{menu ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
      {menu && (
        <nav aria-label="Site menu" className="border-t border-slate-200 bg-white px-4 py-2 min-[900px]:hidden dark:border-white/5 dark:bg-[#0b1220]">
          {SITE_LINKS.filter((l) => !(l.to === '/plans' && planPurchaseHidden())).map((l) => <NavLink key={l.to} to={l.to} end={l.to === '/'} className={({ isActive }) => `block rounded-lg px-3 py-2.5 text-base font-semibold ${isActive ? 'bg-slate-500/10 text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-300'}`}>{l.label}</NavLink>)}
        </nav>
      )}
      <motion.div aria-hidden style={{ scaleX: progress }} className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-linear-to-r from-primary-700 to-magenta-500" />
    </header>
  );
}
