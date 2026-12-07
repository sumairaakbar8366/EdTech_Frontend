import { Pause, Play, ShieldCheck, Volume2, VolumeX } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from 'react';
import { Link } from 'react-router';
import { SPONSOR_NAME } from '@/config/brand';
import { Reveal } from '@/features/marketing/components/Reveal';
import { appear, easeOut } from '@/features/marketing/video/art';
import { useTheme } from '@/app/providers/ThemeProvider';
import { CyberLight } from '@/features/marketing/video/cyber';
import { SECURITY_CHAPTERS, SECURITY_STARTS, SECURITY_TOTAL_MS, securityChapterAt } from '@/features/marketing/video/security.chapters';

const STAGE_W = 560;
const STAGE_H = 640;
/** The pictures are drawn on a 560 wide stage and shown at this fraction of it, so the whole story fits on one screen. */
const SHOWN = 0.66;
const SPEED = 1.1;

/**
 * How the system keeps a school safe, told with 3D pictures that move on their own, one chapter at a time.
 * No video box: the pictures stand on the page and lean towards the pointer. Music is optional and starts off.
 */
export function SecuritySection({ full = false }: { full?: boolean }) {
  const light = useTheme().resolved === 'light';
  const reduce = useReducedMotion();
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const audio = useRef<HTMLAudioElement>(null);
  const tilt = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const [time, setTime] = useState(SECURITY_STARTS[0]! + 2800);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const [sound, setSound] = useState(false);
  const [scale, setScale] = useState(1);
  const [, frame] = useState(0);
  const playing = inView && !paused && !reduce;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(!!e && e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useLayoutEffect(() => {
    const el = stage.current;
    if (!el) return;
    const fit = () => setScale(Math.min(1, el.clientWidth / STAGE_W));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  useEffect(() => {
    if (!inView) return;
    let last = performance.now();
    let raf = requestAnimationFrame(function tick(now) {
      const dt = Math.min(100, now - last);
      last = now;
      if (playing) setTime((x) => (x + dt * SPEED) % SECURITY_TOTAL_MS);
      const k = tilt.current;
      k.x += (k.tx - k.x) * 0.08;
      k.y += (k.ty - k.y) * 0.08;
      frame((n) => n + 1);
      raf = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(raf);
  }, [inView, playing]);
  useEffect(() => {
    const a = audio.current;
    if (!a) return;
    a.volume = 0.4;
    if (sound && inView && !paused) a.play().catch(() => setSound(false));
    else a.pause();
  }, [sound, inView, paused]);

  const { i, t } = securityChapterAt(time);
  const c = SECURITY_CHAPTERS[i]!;
  const out = 1 - easeOut((t - (c.ms - 450)) / 450);
  const textO = Math.min(appear(t, 0, 500), out);
  const k = tilt.current;
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    tilt.current.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    tilt.current.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
  };
  const onLeave = () => { tilt.current.tx = 0; tilt.current.ty = 0; };

  return (
    <section id="security" ref={root} className="relative scroll-mt-16 overflow-hidden py-8 sm:py-10" style={{ backgroundColor: light ? '#eef3f9' : '#040b16' }} aria-label="How we keep a school safe">
      {/* the picture fills the section, centred; a soft wash over it keeps the writing easy to read */}
      <img src="/images/marketing/security-bg.jpg" alt="" aria-hidden className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-center" style={{ opacity: light ? 0.5 : 0.6 }} />
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: light ? 'linear-gradient(90deg, rgb(244 247 251 / .5), rgb(244 247 251 / .62) 55%, rgb(244 247 251 / .72))' : 'linear-gradient(90deg, rgb(3 10 24 / .5), rgb(3 10 24 / .62) 55%, rgb(3 10 24 / .72))' }} />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-8">
        {!full && <div id="security-title" className="mx-auto max-w-3xl text-center">
          <span className="inline-block border-l-2 border-orange-500 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-[0.14em]" style={{ background: light ? 'rgb(15 23 42 / .07)' : 'rgb(255 255 255 / .08)', color: light ? '#0f766e' : '#99f6e4' }}>Security</span>
          <h2 className="mt-3 font-display font-semibold !text-[clamp(1.5rem,2.2vw,2rem)]" style={{ color: light ? '#0f172a' : '#f8fafc' }}>Built so a school can trust it with everything</h2>
          <p className="mx-auto mt-2 max-w-2xl text-base leading-7" style={{ color: light ? '#475569' : '#b6c4d6' }}>Schools hand us their students, their staff and their money. This is how we keep each school’s data separate, private and on record.</p>
        </div>}
        <div className="mt-4 grid items-center gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-10">
          <div className="order-1 min-w-0">
            <div ref={stage} className="relative mx-auto w-full" style={{ maxWidth: STAGE_W * SHOWN, height: STAGE_H * scale, touchAction: 'pan-y' }} onPointerMove={onMove} onPointerLeave={onLeave} aria-hidden>
              <div className="absolute left-0 top-0 origin-top-left" style={{ width: STAGE_W, height: STAGE_H, transform: `scale(${scale})` }}>
                <div style={{ position: 'absolute', inset: 0, opacity: out, transform: `perspective(1400px) rotateY(${k.x * 9}deg) rotateX(${-k.y * 5}deg)`, transformStyle: 'preserve-3d' }}><CyberLight.Provider value={light}>{c.visual(t)}</CyberLight.Provider></div>
              </div>
            </div>
          </div>
          <Reveal className="order-2">
            <div className="min-h-[11rem]" aria-live="off">
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600 dark:text-orange-400" style={{ opacity: textO }}>{String(i + 1).padStart(2, '0')} / {SECURITY_CHAPTERS.length} · {c.cap}</div>
              <div role="heading" aria-level={3} className="mt-3 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl" style={{ color: light ? '#0f172a' : '#f8fafc',  opacity: textO, transform: `translateY(${(1 - appear(t, 0, 600)) * 18}px)` }}>{c.head}</div>
              <p className="mt-3 max-w-xl text-base leading-relaxed" style={{ color: light ? '#334155' : '#c3cfdf',  opacity: Math.min(appear(t, 250, 600), out), transform: `translateY(${(1 - appear(t, 250, 600)) * 14}px)` }}>{c.text}</p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Chapters">
                {SECURITY_CHAPTERS.map((ch, n) => (
                  <button key={ch.id} type="button" role="tab" aria-selected={n === i} aria-label={ch.cap} title={ch.cap} onClick={() => setTime(SECURITY_STARTS[n]! + 1400)} className="group grid h-6 place-items-center px-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500">
                    <span className={`block h-2 rounded-full transition-all ${n === i ? 'w-8 bg-orange-500' : 'w-2 bg-slate-400 group-hover:bg-slate-500 dark:bg-slate-500 dark:group-hover:bg-slate-300'}`} />
                  </button>
                ))}
              </div>
              <button type="button" onClick={() => setPaused((p) => !p)} aria-label={playing ? 'Pause' : 'Play'} className="grid h-9 w-9 place-items-center rounded-full text-slate-700 ring-1 ring-slate-400/60 transition hover:bg-slate-900/10 dark:bg-white/10 dark:text-slate-100 dark:ring-white/25 dark:hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500">{playing ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}</button>
              <button type="button" onClick={() => setSound((s) => !s)} aria-pressed={sound} className="inline-flex h-9 items-center gap-2 rounded-full px-3.5 text-sm font-semibold text-slate-700 ring-1 ring-slate-400/60 transition hover:bg-slate-900/10 dark:text-slate-100 dark:ring-white/25 dark:hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500">{sound ? <Volume2 size={16} /> : <VolumeX size={16} />} {sound ? 'Music on' : 'Music off'}</button>
            </div>
            {!full && (
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link to="/security" className="inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-bold uppercase text-white shadow-glow hover:brightness-110"><ShieldCheck size={16} /> See the full security details</Link>
                <span className="text-sm text-slate-500 dark:text-slate-400">Powered by <a href="https://a-nets.com" target="_blank" rel="noopener" className="font-semibold text-slate-700 hover:underline dark:text-slate-200">{SPONSOR_NAME}</a></span>
              </div>
            )}
          </Reveal>
        </div>
      </div>
      <audio ref={audio} src="/audio/skool-edtech-theme.mp3" loop preload="none" />
    </section>
  );
}
