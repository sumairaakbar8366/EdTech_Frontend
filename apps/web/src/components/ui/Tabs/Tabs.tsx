import type { LucideIcon } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useId, useRef, useState } from 'react';

/** Segmented tabs; the active tab is filled with the brand colour. When more tabs are hidden to the right the edge fades, as a hint to swipe. */
export function Tabs<T extends string>({ tabs, value, onChange }: { tabs: { id: T; label: string; icon: LucideIcon }[]; value: T; onChange: (id: T) => void }) {
  const pill = useId();
  const bar = useRef<HTMLDivElement>(null);
  const [more, setMore] = useState(false);
  useEffect(() => {
    const el = bar.current;
    if (!el) return;
    const check = () => setMore(el.scrollWidth - el.clientWidth - el.scrollLeft > 4);
    check();
    el.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    return () => { el.removeEventListener('scroll', check); window.removeEventListener('resize', check); };
  }, [tabs.length]);
  return (
    <div
      ref={bar}
      role="tablist"
      style={more ? { WebkitMaskImage: 'linear-gradient(to right, #000 calc(100% - 28px), transparent)', maskImage: 'linear-gradient(to right, #000 calc(100% - 28px), transparent)' } : undefined}
      className="surface mb-6 inline-flex max-w-full flex-nowrap gap-1 overflow-x-auto rounded-xl p-1 sm:flex-wrap [&>button]:shrink-0 [&>button]:whitespace-nowrap"
    >
      {tabs.map((t) => {
        const active = t.id === value;
        return (
          <button
            key={t.id}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(t.id)}
            className={`focus-ring relative inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold sm:px-4 sm:text-base uppercase tracking-wide transition-colors ${
              active ? 'text-white' : 'text-slate-600 hover:bg-slate-500/10 dark:text-slate-300'
            }`}
          >
            {active && <motion.span layoutId={pill} className="absolute inset-0 rounded-lg bg-brand" transition={{ duration: 0.18, ease: 'easeOut' }} />}
            <span className="relative inline-flex items-center gap-2">
              <t.icon size={16} /> {t.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
