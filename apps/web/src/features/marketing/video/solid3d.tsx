import type { CSSProperties, ReactNode } from 'react';

export interface Palette { front: string; top: string; side: string }
/** The logo's steel blues and navy: a cube lit from the top left. */
export const STEEL: Palette = { front: '#2f4668', top: '#5b7ba3', side: '#1c2a3f' };
export const GREEN: Palette = { front: '#0b7a58', top: '#34d399', side: '#065f46' };
export const AMBER: Palette = { front: '#c2570c', top: '#fb923c', side: '#7c2d12' };

/**
 * A box drawn in CSS 3D (six faces). `faces.front` holds what is written on its front. Put it inside
 * a stage; it brings its own perspective, and `rotY` / `rotX` turn it.
 */
export function Box3D({ x, y, w, h, d, rotX = -16, rotY = 26, rotZ = 0, o = 1, colors = STEEL, front, top, glow, style }: {
  x: number; y: number; w: number; h: number; d: number; rotX?: number; rotY?: number; rotZ?: number; o?: number;
  colors?: Palette; front?: ReactNode; top?: ReactNode; glow?: string; style?: CSSProperties;
}) {
  const face: CSSProperties = { position: 'absolute', backfaceVisibility: 'hidden' };
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, perspective: 1500, ...style }}>
      {glow && <div style={{ position: 'absolute', inset: -24, borderRadius: 40, background: `radial-gradient(closest-side, ${glow}, transparent)`, filter: 'blur(6px)' }} />}
      <div style={{ position: 'relative', width: '100%', height: '100%', transformStyle: 'preserve-3d', transform: `rotateX(${rotX}deg) rotateY(${rotY}deg) rotateZ(${rotZ}deg)` }}>
        <div style={{ ...face, width: w, height: h, background: colors.front, transform: `translateZ(${d / 2}px)`, display: 'grid', placeItems: 'center', boxShadow: 'inset 0 0 0 1px rgb(255 255 255 / .12)', borderRadius: 3 }}>{front}</div>
        <div style={{ ...face, width: w, height: h, background: colors.side, transform: `rotateY(180deg) translateZ(${d / 2}px)` }} />
        <div style={{ ...face, width: d, height: h, left: (w - d) / 2, background: colors.side, transform: `rotateY(90deg) translateZ(${w / 2}px)` }} />
        <div style={{ ...face, width: d, height: h, left: (w - d) / 2, background: colors.side, transform: `rotateY(-90deg) translateZ(${w / 2}px)`, filter: 'brightness(.85)' }} />
        <div style={{ ...face, width: w, height: d, top: (h - d) / 2, background: colors.top, transform: `rotateX(90deg) translateZ(${h / 2}px)`, display: 'grid', placeItems: 'center' }}>{top}</div>
        <div style={{ ...face, width: w, height: d, top: (h - d) / 2, background: colors.side, transform: `rotateX(-90deg) translateZ(${h / 2}px)` }} />
      </div>
    </div>
  );
}

/** A small label that floats over a scene. */
export function Tag({ x, y, children, tone = 'light', o = 1, dy = 0 }: { x: number; y: number; children: ReactNode; tone?: 'light' | 'red' | 'green' | 'orange'; o?: number; dy?: number }) {
  const tones = { light: 'background:#fff;color:#0f172a', red: 'background:#dc2626;color:#fff', green: 'background:#059669;color:#fff', orange: 'background:#ea580c;color:#fff' };
  const [bg, fg] = tones[tone].split(';').map((s) => s.split(':')[1]!);
  return (
    <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%, ${dy}px)`, opacity: o, background: bg, color: fg, padding: '7px 14px', borderRadius: 99, fontSize: 17, fontWeight: 700, whiteSpace: 'nowrap', boxShadow: '0 10px 24px -10px rgb(0 0 0 / .5)' }}>{children}</div>
  );
}

export const RED: Palette = { front: '#b91c1c', top: '#f87171', side: '#7f1d1d' };
