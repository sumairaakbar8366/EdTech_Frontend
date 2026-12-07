import { BookOpen, PlayCircle, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router';

const KEY = 'skool.guidePrompt.dismissed';
const seen = () => { try { return localStorage.getItem(KEY) === '1'; } catch { return false; } };

/**
 * A small card on the home page that points new visitors to the guide and the videos. It shows once
 * the visitor has looked around for a few seconds, and stays away once it has been closed.
 */
export function GuidePrompt() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (seen()) return;
    const timer = window.setTimeout(() => setShow(true), 9000);
    return () => window.clearTimeout(timer);
  }, []);
  const close = () => {
    setShow(false);
    try { localStorage.setItem(KEY, '1'); } catch { /* the card simply shows again next visit */ }
  };
  if (!show) return null;
  return (
    <aside role="complementary" aria-label="Guide and videos" className="fixed bottom-4 left-4 z-40 w-[min(21rem,calc(100vw-2rem))] rounded-2xl bg-white p-4 text-slate-800 shadow-2xl ring-1 ring-slate-200 max-[640px]:bottom-20 print:hidden">
      <button type="button" onClick={close} aria-label="Close" className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-lg text-slate-500 hover:bg-slate-100"><X size={16} /></button>
      <div className="pr-8 text-base font-bold text-slate-900">New here? Need a guide?</div>
      <p className="mt-1 text-sm leading-relaxed text-slate-600">See how every part of the system works, with short videos for each role and a step by step user guide.</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <Link to="/help#videos" onClick={close} className="inline-flex items-center gap-1.5 rounded-lg bg-orange-500 px-3.5 py-2 text-sm font-bold text-white hover:bg-orange-600"><PlayCircle size={16} /> Watch guide videos</Link>
        <Link to="/guide" onClick={close} className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold text-slate-700 ring-1 ring-slate-300 hover:bg-slate-50"><BookOpen size={16} /> Read the guide</Link>
      </div>
    </aside>
  );
}
