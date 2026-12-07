import { Pause, Play, Smartphone, Volume2, VolumeX } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from 'react';
import { Reveal, SectionHeading } from '@/features/marketing/components/Reveal';
import { appear, easeOut } from '@/features/marketing/video/art';
import { CHAPTER_STARTS, CHAPTERS, chapterAt, SHOTS, SPEED, TOTAL_MS } from '@/features/marketing/video/phone.chapters';
import { Phone3D } from '@/features/marketing/video/phone3d';

/** The phones are laid out on a fixed stage and scaled to the width they get, so one design fits every screen. */
const STAGE_W = 560;
const STAGE_H = 640;

/**
 * Landing page: the phone app. No video box: the phones themselves stand on the page, tilt towards the
 * pointer, and tell the story chapter by chapter (open the app, real screens, fingerprint/face and
 * location attendance with no proxy, offline). Music is optional and off until the visitor turns it on.
 */
export function MobileAppSection() {
  const reduce = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const audio = useRef<HTMLAudioElement>(null);
  const tilt = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const [time, setTime] = useState(CHAPTER_STARTS[0]! + 2500);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const [sound, setSound] = useState(false);
  const [scale, setScale] = useState(1);
  const [, frame] = useState(0);
  const playing = inView && !paused && !reduce;

  // On screen or not.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(!!e && e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // The screens the story uses, fetched when the section first comes near, so a chapter never waits for a picture.
  useEffect(() => {
    if (!inView) return;
    for (const s of SHOTS) new Image().src = `/guide/screens/${s}.jpg`;
  }, [inView]);

  // Fit the stage to its column.
  useLayoutEffect(() => {
    const el = stage.current;
    if (!el) return;
    const fit = () => setScale(Math.min(1, el.clientWidth / STAGE_W));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // One clock: the story moves while it is on screen, and the tilt eases towards the pointer.
  useEffect(() => {
    if (!inView) return;
    let last = performance.now();
    let raf = requestAnimationFrame(function tick(now) {
      const dt = Math.min(100, now - last);
      last = now;
      if (playing) setTime((x) => (x + dt * SPEED) % TOTAL_MS);
      const k = tilt.current;
      k.x += (k.tx - k.x) * 0.08;
      k.y += (k.ty - k.y) * 0.08;
      frame((n) => n + 1);
      raf = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(raf);
  }, [inView, playing]);

  // Music: only while on screen, only when switched on.
  useEffect(() => {
    const a = audio.current;
    if (!a) return;
    a.volume = 0.4;
    if (sound && inView && !paused) a.play().catch(() => setSound(false));
    else a.pause();
  }, [sound, inView, paused]);

  const { i, t } = chapterAt(time);
  const c = CHAPTERS[i]!;
  const out = 1 - easeOut((t - (c.ms - 450)) / 450);
  const textO = Math.min(appear(t, 0, 500), out);
  const k = tilt.current;
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    tilt.current.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    tilt.current.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
  };
  const onLeave = () => { tilt.current.tx = 0; tilt.current.ty = 0; };
  const goTo = (n: number) => setTime(CHAPTER_STARTS[n]! + 1200);

  const float = (n: number) => Math.sin(time / 1300 + n) * 7;
  const rotX = 3 - k.y * 8;
  const labels = c.labels ?? ['ANDROID', 'IPHONE'];
  const rise = (at: number) => (1 - easeOut((t - at) / 900)) * 60;

  return (
    <section id="app" ref={root} className="relative scroll-mt-16 overflow-hidden py-16 sm:py-20" aria-labelledby="app-title">
      {/* soft light behind the phones */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -right-24 top-10 h-[34rem] w-[34rem] rounded-full" style={{ background: 'radial-gradient(closest-side, rgb(255 107 0 / .14), transparent)' }} />
        <div className="absolute -left-32 bottom-0 h-[30rem] w-[30rem] rounded-full" style={{ background: 'radial-gradient(closest-side, rgb(82 102 123 / .16), transparent)' }} />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-8">
        <div id="app-title"><SectionHeading kicker="Mobile app" title="Skool EdTech is on your phone too" text="The same screens as the website on Android and iPhone, plus attendance that only works for the right person, in the right place." /></div>

        <div className="mt-10 grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-12">
          {/* the story */}
          <Reveal className="order-2 lg:order-1">
            <div className="min-h-[12.5rem]" aria-live="off">
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600" style={{ opacity: textO }}>
                {String(i + 1).padStart(2, '0')} / {CHAPTERS.length} · {c.cap}
              </div>
              <div role="heading" aria-level={3} className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl" style={{ opacity: textO, transform: `translateY(${(1 - appear(t, 0, 600)) * 18}px)` }}>{c.head}</div>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-600" style={{ opacity: Math.min(appear(t, 250, 600), out), transform: `translateY(${(1 - appear(t, 250, 600)) * 14}px)` }}>{c.text}</p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Chapters">
                {CHAPTERS.map((ch, n) => (
                  <button key={ch.id} type="button" role="tab" aria-selected={n === i} aria-label={ch.cap} title={ch.cap} onClick={() => goTo(n)} className="group grid h-6 place-items-center px-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500">
                    <span className={`block h-2 rounded-full transition-all ${n === i ? 'w-8 bg-orange-500' : 'w-2 bg-slate-300 group-hover:bg-slate-400'}`} />
                  </button>
                ))}
              </div>
              <button type="button" onClick={() => setPaused((p) => !p)} aria-label={playing ? 'Pause the tour' : 'Play the tour'} className="grid h-9 w-9 place-items-center rounded-full bg-slate-900/8 text-slate-700 ring-1 ring-slate-300 transition hover:bg-slate-900/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500">
                {playing ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
              </button>
              <button type="button" onClick={() => setSound((s) => !s)} aria-pressed={sound} className="inline-flex h-9 items-center gap-2 rounded-full px-3.5 text-sm font-semibold text-slate-700 ring-1 ring-slate-300 transition hover:bg-slate-900/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500">
                {sound ? <Volume2 size={16} /> : <VolumeX size={16} />} {sound ? 'Music on' : 'Music off'}
              </button>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/install.html" className="inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-bold uppercase text-white shadow-glow hover:brightness-110"><Smartphone size={16} /> Get the Android app</a>
              <a href="/install.html" className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-bold uppercase text-slate-700 ring-1 ring-slate-300 hover:bg-slate-50">iPhone: add to Home Screen</a>
            </div>
            <p className="mt-4 max-w-xl text-sm text-slate-500">On Android, download the app file and install it. On iPhone, open the site in Safari and add it to your Home Screen. It opens like an app.</p>
          </Reveal>

          {/* the phones: no frame, just the phones on the page */}
          <div className="order-1 min-w-0 lg:order-2">
            <div ref={stage} className="relative mx-auto w-full" style={{ maxWidth: STAGE_W, height: STAGE_H * scale, touchAction: 'pan-y' }} onPointerMove={onMove} onPointerLeave={onLeave} aria-hidden>
              <div className="absolute left-0 top-0 origin-top-left" style={{ width: STAGE_W, height: STAGE_H, transform: `scale(${scale})` }}>
                <div style={{ position: 'absolute', inset: 0, opacity: out }}>
                  {c.layout === 'pair' ? (
                    <>
                      <Phone3D light kind="android" x={26} y={70 + rise(0) + float(0)} w={222} rotY={-18 + k.x * 16} rotX={rotX} rotZ={-1.5} label={labels[0]}>{c.screen({ kind: 'android', w: 222, t, side: 0 })}</Phone3D>
                      <Phone3D light kind="ios" x={312} y={96 + rise(250) + float(1.7)} w={222} rotY={18 + k.x * 16} rotX={rotX} rotZ={1.5} label={labels[1]}>{c.screen({ kind: 'ios', w: 222, t: t - 250, side: 1 })}</Phone3D>
                    </>
                  ) : (
                    <Phone3D light kind={c.kind ?? 'android'} x={150} y={26 + rise(0) + float(0)} w={260} rotY={-10 + Math.sin(time / 1900) * 8 + k.x * 18} rotX={rotX} rotZ={-1} label={(c.kind ?? 'android') === 'ios' ? 'IPHONE' : 'ANDROID'}>{c.screen({ kind: c.kind ?? 'android', w: 260, t, side: 0 })}</Phone3D>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <audio ref={audio} src="/audio/skool-edtech-theme.mp3" loop preload="none" />
    </section>
  );
}
