import { createContext, useContext, useMemo } from 'react';
import { rnd } from '@/features/marketing/video/art';

/** Rows of 0s and 1s, the same on every draw for one seed. */
const binaryRows = (seed: number, rows: number, cols: number) =>
  Array.from({ length: rows }, (_, r) => Array.from({ length: cols }, (_, c) => (rnd(seed * 9973 + r * 131 + c) > 0.5 ? '1' : '0')).join(' '));

/** True on the light page: the pictures that sit on the backdrop use the darker teal there. */
export const CyberLight = createContext(false);

const LINE = 22;
const ROWS = 34;

/**
 * The night-time backdrop behind the security story: deep navy, a drifting field of binary, a glowing
 * grid floor and circuit traces with a pulse running along them. Made of CSS and SVG only (no photo),
 * and driven by `t`, so the recorder and the page draw the same thing. Fills its parent.
 */
export function CyberBackdrop({ t = 0, seed = 1, shade = false, light = false }: { t?: number; seed?: number; shade?: boolean; light?: boolean }) {
  const rows = useMemo(() => binaryRows(seed, ROWS, 64), [seed]);
  const drift = (t / 55) % (ROWS * LINE);
  const traces = [
    { d: 'M-20 560 H220 V470 H430 V380 H700 V300 H980 V210 H1300', c: light ? '#0d9488' : '#2dd4bf', n: [[220, 560], [430, 470], [700, 380], [980, 300]], at: 0 },
    { d: 'M-20 130 H180 V210 H360 V90 H640 V160 H900 V60 H1300', c: light ? '#0284c7' : '#38bdf8', n: [[180, 130], [360, 210], [640, 90], [900, 160]], at: 1700 },
    { d: 'M1300 640 H1040 V560 H820 V650 H560 V600 H300 V700', c: light ? '#ea580c' : '#fb923c', n: [[1040, 640], [820, 560], [560, 650], [300, 600]], at: 900 },
  ];
  return (
    <div aria-hidden style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', background: light ? 'linear-gradient(160deg,#c9dde7 0%,#d8e8f0 52%,#e3eef6 100%)' : 'linear-gradient(160deg,#030912 0%,#06182a 52%,#082033 100%)' }}>
      <div style={{ position: 'absolute', inset: 0, background: light ? 'radial-gradient(760px 480px at 74% 26%, rgb(20 184 166 / .30), transparent 66%), radial-gradient(640px 420px at 8% 92%, rgb(56 130 246 / .22), transparent 64%), radial-gradient(420px 300px at 96% 96%, rgb(255 107 0 / .14), transparent 70%)' : 'radial-gradient(760px 480px at 74% 26%, rgb(20 184 166 / .30), transparent 66%), radial-gradient(640px 420px at 8% 92%, rgb(37 99 235 / .30), transparent 64%), radial-gradient(420px 300px at 96% 96%, rgb(255 107 0 / .18), transparent 70%)' }} />
      {/* binary field, drifting upwards */}
      <div style={{ position: 'absolute', inset: '-40px 0 0 0', opacity: light ? 0.16 : 0.12, maskImage: 'linear-gradient(90deg, transparent 0%, #000 22%, #000 78%, transparent 100%)', WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, #000 22%, #000 78%, transparent 100%)' }}>
        <div style={{ transform: `translateY(${-drift}px)`, fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: 15, lineHeight: `${LINE}px`, letterSpacing: 3, color: light ? '#0f766e' : '#5eead4', whiteSpace: 'pre', textAlign: 'center' }}>
          {[...rows, ...rows].map((r, i) => <div key={i}>{r}</div>)}
        </div>
      </div>
      {/* glowing grid floor */}
      <div style={{ position: 'absolute', left: '-20%', right: '-20%', bottom: 0, height: '46%', perspective: 520, maskImage: 'linear-gradient(0deg, #000 0%, transparent 92%)', WebkitMaskImage: 'linear-gradient(0deg, #000 0%, transparent 92%)' }}>
        <div style={{ position: 'absolute', inset: 0, transformOrigin: '50% 100%', transform: 'rotateX(64deg)', backgroundImage: light ? 'linear-gradient(rgb(13 148 136 / .3) 1px, transparent 1px), linear-gradient(90deg, rgb(13 148 136 / .3) 1px, transparent 1px)' : 'linear-gradient(rgb(45 212 191 / .42) 1px, transparent 1px), linear-gradient(90deg, rgb(45 212 191 / .42) 1px, transparent 1px)', backgroundSize: '64px 64px', backgroundPosition: `0 ${(t / 20) % 64}px` }} />
      </div>
      {/* circuit traces with a pulse */}
      <svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        {traces.map((tr) => (
          <g key={tr.c}>
            <path d={tr.d} fill="none" stroke={tr.c} strokeOpacity={light ? 0.4 : 0.2} strokeWidth={2} />
            <path d={tr.d} fill="none" stroke={tr.c} strokeWidth={3} strokeLinecap="round" strokeDasharray="70 900" strokeDashoffset={-((t + tr.at) / 3.2) % 970} style={{ filter: `drop-shadow(0 0 6px ${tr.c})` }} />
            {tr.n.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={5} fill={light ? '#e8f2f8' : '#06182a'} stroke={tr.c} strokeWidth={2} />)}
          </g>
        ))}
      </svg>
      {shade && <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgb(3 9 18 / .78) 0%, rgb(3 9 18 / .55) 46%, transparent 72%)' }} />}
      <div style={{ position: 'absolute', inset: 0, background: light ? 'radial-gradient(closest-side at 50% 50%, transparent 60%, rgb(148 175 195 / .35) 100%)' : 'radial-gradient(closest-side at 50% 50%, transparent 55%, rgb(0 0 0 / .5) 100%)' }} />
    </div>
  );
}

/**
 * A glowing shield with a keyhole and digits inside it, standing on a lit disc with rings turning
 * around it. Positioned by its top-left corner; `w` is its width.
 */
export function HoloShield({ x, y, w, t = 0, o = 1, tone }: { x: number; y: number; w: number; t?: number; o?: number; tone?: string }) {
  const light = useContext(CyberLight);
  tone ??= light ? '#0f9488' : '#2dd4bf';
  const digits = useMemo(() => binaryRows(7, 14, 16), []);
  return (
    <svg viewBox="-60 -30 320 330" width={w * 1.6} height={w * 1.65} style={{ position: 'absolute', left: x - w * 0.3, top: y - w * 0.15, opacity: o, overflow: 'visible' }} aria-hidden>
      <defs>
        <clipPath id="shield-clip"><path d="M100 6 L186 38 V112 C186 168 148 210 100 234 C52 210 14 168 14 112 V38 Z" /></clipPath>
        <linearGradient id="shield-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={tone} stopOpacity={0.34} /><stop offset="1" stopColor="#0ea5e9" stopOpacity={0.08} /></linearGradient>
      </defs>
      <ellipse cx="100" cy="262" rx="92" ry="20" fill={tone} opacity={0.22} />
      <ellipse cx="100" cy="262" rx="64" ry="12" fill="none" stroke={tone} strokeWidth={2} opacity={0.8} />
      <ellipse cx="100" cy="150" rx="128" ry="34" fill="none" stroke={tone} strokeOpacity={0.55} strokeWidth={1.6} strokeDasharray="6 10" strokeDashoffset={-t / 30} transform="rotate(-14 100 150)" />
      <ellipse cx="100" cy="150" rx="150" ry="44" fill="none" stroke="#38bdf8" strokeOpacity={0.4} strokeWidth={1.4} strokeDasharray="3 14" strokeDashoffset={t / 24} transform="rotate(12 100 150)" />
      <path d="M100 6 L186 38 V112 C186 168 148 210 100 234 C52 210 14 168 14 112 V38 Z" fill="url(#shield-fill)" />
      <g clipPath="url(#shield-clip)" fontFamily="ui-monospace, Menlo, monospace" fontSize="11" fill={tone} opacity={0.5}>
        {digits.map((r, i) => <text key={i} x="10" y={20 + i * 16 - ((t / 90) % 16)}>{r}</text>)}
      </g>
      <path d="M100 6 L186 38 V112 C186 168 148 210 100 234 C52 210 14 168 14 112 V38 Z" fill="none" stroke={tone} strokeWidth={3} style={{ filter: `drop-shadow(0 0 10px ${tone})` }} />
      <circle cx="100" cy="102" r="19" fill={light ? '#e8f2f8' : '#06182a'} stroke={tone} strokeWidth={3} />
      <path d="M92 116 H108 L113 154 H87 Z" fill={light ? '#e8f2f8' : '#06182a'} stroke={tone} strokeWidth={3} strokeLinejoin="round" />
    </svg>
  );
}
