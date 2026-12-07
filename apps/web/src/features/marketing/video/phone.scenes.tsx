import type { ReactNode } from 'react';
import { BRAND_LOGO_SRC } from '@/components/brand/BrandLogo';
import { appear, clamp, easeOut, pop, Stage } from '@/features/marketing/video/art';
import { CHAPTERS, SHOTS, SPEED, type Chapter } from '@/features/marketing/video/phone.chapters';
import { Phone3D } from '@/features/marketing/video/phone3d';
import type { SceneVideoDef } from '@/features/marketing/video/SceneVideo';

/**
 * "Skool EdTech on your phone" as a film (1280 × 720, about a minute and a half), made from the same
 * chapters as the page section. The recorder plays it at /watch/phone-app and writes the MP4.
 */

const BG = 'radial-gradient(900px 520px at 72% 28%, rgb(255 107 0 / .22), transparent 62%), radial-gradient(700px 420px at 12% 90%, rgb(82 102 123 / .35), transparent 60%), linear-gradient(160deg,#0b1426 0%,#16233f 55%,#1f2f46 100%)';

const Title = ({ children, o = 1, dy = 0, size = 52 }: { children: ReactNode; o?: number; dy?: number; size?: number }) => (
  <div style={{ fontSize: size, fontWeight: 800, color: '#fff', lineHeight: 1.12, letterSpacing: -1, opacity: o, transform: `translateY(${dy}px)` }}>{children}</div>
);

const Logo = ({ size }: { size: number }) => <img src={BRAND_LOGO_SRC} alt="" draggable={false} style={{ width: size, height: size, objectFit: 'contain' }} />;

const Button = ({ head, sub, o, accent }: { head: string; sub: string; o: number; accent?: boolean }) => (
  <div style={{ padding: '18px 28px', borderRadius: 20, background: accent ? '#ff6b00' : 'rgb(255 255 255 / .12)', boxShadow: accent ? '0 18px 36px -16px rgb(255 107 0 / .7)' : 'inset 0 0 0 1px rgb(255 255 255 / .25)', opacity: o, transform: `translateY(${(1 - o) * 24}px)`, color: '#fff', textAlign: 'center' }}>
    <div style={{ fontSize: 30, fontWeight: 800 }}>{head}</div>
    <div style={{ fontSize: 21, opacity: 0.85, marginTop: 2 }}>{sub}</div>
  </div>
);

/** Two phones side by side under a headline. */
function Pair({ c, t, d }: { c: Chapter; t: number; d: number }) {
  const labels = c.labels ?? ['ANDROID', 'IPHONE'];
  const up = (at: number) => (1 - easeOut((t - at) / 1000)) * 120;
  const out = 1 - easeOut((t - (d - 450)) / 450);
  const sway = (k: number) => Math.sin(t / 1500 + k) * 4;
  return (
    <Stage bg={BG}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 24, textAlign: 'center', opacity: out }}>
        <Title size={c.head.length > 36 ? 42 : 48} o={appear(t, 100, 700)} dy={(1 - appear(t, 100, 700)) * 20}>{c.head}</Title>
      </div>
      <div style={{ opacity: out }}>
        <Phone3D kind="android" x={388} y={96 + up(300)} w={224} rotY={-16 + sway(0)} rotX={3} rotZ={-1.5} label={labels[0]}>{c.screen({ kind: 'android', w: 224, t, side: 0 })}</Phone3D>
        <Phone3D kind="ios" x={668} y={96 + up(600)} w={224} rotY={16 + sway(1)} rotX={3} rotZ={1.5} label={labels[1]}>{c.screen({ kind: 'ios', w: 224, t: t - 250, side: 1 })}</Phone3D>
      </div>
    </Stage>
  );
}

/** Text on the left, one phone on the right. */
function Single({ c, i, n, t, d }: { c: Chapter; i: number; n: number; t: number; d: number }) {
  const kind = c.kind ?? 'android';
  const w = 276;
  const sway = Math.sin(t / 1700 + i) * 13 - 9;
  const rise = (1 - easeOut(t / 900)) * 70;
  const out = 1 - easeOut((t - (d - 500)) / 500);
  return (
    <Stage bg={BG}>
      <div style={{ position: 'absolute', left: 96, top: 150, width: 560, opacity: out }}>
        <span style={{ display: 'inline-block', padding: '6px 16px', borderRadius: 99, fontSize: 22, fontWeight: 800, letterSpacing: 1.2, color: '#fff', background: kind === 'ios' ? 'rgb(255 255 255 / .16)' : 'rgb(255 107 0 / .85)', opacity: appear(t, 100) }}>{kind === 'ios' ? 'IPHONE' : 'ANDROID'}</span>
        <div style={{ height: 22 }} />
        <Title o={appear(t, 250, 600)} dy={(1 - appear(t, 250, 600)) * 24}>{c.head}</Title>
        <div style={{ marginTop: 16, fontSize: 27, lineHeight: 1.4, color: '#cbd5e1', opacity: appear(t, 700, 600), transform: `translateY(${(1 - appear(t, 700, 600)) * 20}px)` }}>{c.text}</div>
        <div style={{ marginTop: 40, display: 'flex', gap: 10 }}>
          {Array.from({ length: n }, (_, k) => <span key={k} style={{ width: k === i ? 44 : 14, height: 10, borderRadius: 99, background: k === i ? '#ff6b00' : 'rgb(255 255 255 / .28)' }} />)}
        </div>
      </div>
      <div style={{ opacity: out }}>
        <Phone3D kind={kind} x={806} y={30 + rise} w={w} rotY={sway} rotX={4} rotZ={-1.5}>{c.screen({ kind, w, t, side: 0 })}</Phone3D>
      </div>
    </Stage>
  );
}

/** The ending: two real screens and how to get the app. */
function Outro({ c, t }: { c: Chapter; t: number }) {
  return (
    <Stage bg={BG}>
      <Phone3D kind="android" x={92} y={104 + (1 - easeOut(t / 900)) * 80} w={240} rotY={22 + Math.sin(t / 1600) * 3} rotX={3}>{c.screen({ kind: 'android', w: 240, t, side: 0 })}</Phone3D>
      <Phone3D kind="ios" x={948} y={104 + (1 - easeOut((t - 250) / 900)) * 80} w={240} rotY={-22 + Math.sin(t / 1600 + 1) * 3} rotX={3}>{c.screen({ kind: 'ios', w: 240, t, side: 1 })}</Phone3D>
      <div style={{ position: 'absolute', left: 372, width: 536, top: 70, textAlign: 'center' }}>
        <div style={{ display: 'grid', placeItems: 'center', opacity: appear(t, 100) }}>
          <div style={{ width: 150, height: 150, borderRadius: 30, overflow: 'hidden', background: '#fff', boxShadow: '0 18px 40px -16px rgb(0 0 0 / .6)', marginBottom: 14 }}><Logo size={150} /></div>
        </div>
        <Title size={44} o={appear(t, 400)}>{c.head}</Title>
        <div style={{ display: 'grid', gap: 16, marginTop: 30 }}>
          <Button head="Android" sub="Download the app (APK) and install" o={clamp(pop(t, 1200))} accent />
          <Button head="iPhone" sub="Open in Safari → Add to Home Screen" o={clamp(pop(t, 1900))} />
        </div>
        <div style={{ marginTop: 26, fontSize: 28, fontWeight: 700, color: '#fdba74', opacity: appear(t, 2800) }}>skooledtech.com/install.html</div>
      </div>
    </Stage>
  );
}

const SINGLES = CHAPTERS.filter((c) => c.layout === 'single');

export const PHONE_APP: SceneVideoDef = {
  id: 'phone-app',
  title: 'Skool EdTech on your phone',
  scenes: CHAPTERS.map((c, idx) => ({
    say: '',
    cap: c.cap,
    min: c.ms / SPEED,
    shots: idx === 0 ? SHOTS : undefined,
    render: ({ t: rt, d: rd }: { t: number; d: number }) => {
      const t = rt * SPEED, d = rd * SPEED;
      return c.id === 'get' ? <Outro c={c} t={t} /> : c.layout === 'pair' ? <Pair c={c} t={t} d={d} /> : <Single c={c} i={SINGLES.indexOf(c)} n={SINGLES.length} t={t} d={d} />;
    },
  })),
};
