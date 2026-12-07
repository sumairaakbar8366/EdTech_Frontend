import type { ReactNode } from 'react';

export type PhoneKind = 'android' | 'ios';

const THICKNESS = 9;

/**
 * A phone drawn in CSS 3D: a body with real thickness (stacked layers), a glass screen with a
 * glare, the camera cut-out of its kind (punch-hole on Android, pill island on iPhone), side
 * buttons and a soft shadow on the floor. Turn it with `rotY` / `rotX`; the screen is `children`.
 */
export function Phone3D({
  kind, x, y, w = 300, rotY = 0, rotX = 0, rotZ = 0, o = 1, children, label, light = false,
}: { kind: PhoneKind; x: number; y: number; w?: number; rotY?: number; rotX?: number; rotZ?: number; o?: number; children?: ReactNode; label?: string; /** The page behind is light (the label chip is dark). */ light?: boolean }) {
  const h = Math.round(w * 2.1);
  const ios = kind === 'ios';
  const bez = ios ? Math.round(w * 0.034) : Math.round(w * 0.028);
  const r = ios ? Math.round(w * 0.19) : Math.round(w * 0.15);
  const body = ios ? 'linear-gradient(145deg,#e7e9ec 0%,#9aa0a8 45%,#d3d6da 100%)' : 'linear-gradient(145deg,#4b5565 0%,#1a202c 50%,#374151 100%)';
  const edge = ios ? '#8d939b' : '#0f1420';
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, perspective: 1800 }}>
      {/* floor shadow */}
      <div style={{ position: 'absolute', left: '8%', right: '8%', bottom: -h * 0.045, height: h * 0.05, background: 'radial-gradient(ellipse at center, rgb(0 0 0 / .5), transparent 70%)', filter: 'blur(7px)' }} />
      <div style={{ position: 'relative', width: '100%', height: '100%', transformStyle: 'preserve-3d', transform: `rotateX(${rotX}deg) rotateY(${rotY}deg) rotateZ(${rotZ}deg)` }}>
        {/* thickness: layers behind the front, darker towards the back */}
        {Array.from({ length: THICKNESS }, (_, i) => (
          <div key={i} style={{ position: 'absolute', inset: 0, borderRadius: r, background: edge, transform: `translateZ(${-(i + 1) * 1.6}px)`, filter: `brightness(${1 - i * 0.04})` }} />
        ))}
        {/* side buttons */}
        <div style={{ position: 'absolute', right: -2, top: h * 0.22, width: 4, height: h * 0.09, borderRadius: 2, background: edge, transform: 'translateZ(-6px)' }} />
        <div style={{ position: 'absolute', left: -2, top: h * 0.18, width: 4, height: h * 0.05, borderRadius: 2, background: edge, transform: 'translateZ(-6px)' }} />
        <div style={{ position: 'absolute', left: -2, top: h * 0.26, width: 4, height: h * 0.08, borderRadius: 2, background: edge, transform: 'translateZ(-6px)' }} />
        {/* front */}
        <div style={{ position: 'absolute', inset: 0, borderRadius: r, background: body, padding: bez, boxShadow: 'inset 0 0 0 1.5px rgb(255 255 255 / .35), 0 30px 60px -28px rgb(0 0 0 / .65)', transform: 'translateZ(0.5px)' }}>
          <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: r - bez, background: '#000', overflow: 'hidden', boxShadow: ios ? 'inset 0 0 0 4px #000' : 'none' }}>
            {children}
            {/* camera cut-out */}
            {ios
              ? <span style={{ position: 'absolute', left: '50%', top: h * 0.016, width: w * 0.3, height: w * 0.085, transform: 'translateX(-50%)', borderRadius: 99, background: '#000', zIndex: 5 }} />
              : <span style={{ position: 'absolute', left: '50%', top: h * 0.018, width: w * 0.045, height: w * 0.045, transform: 'translateX(-50%)', borderRadius: 99, background: '#05070b', boxShadow: '0 0 0 2px #1f2937', zIndex: 5 }} />}
            {/* glass glare */}
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(115deg, rgb(255 255 255 / .22) 0%, rgb(255 255 255 / 0) 34%, rgb(255 255 255 / 0) 70%, rgb(255 255 255 / .08) 100%)', pointerEvents: 'none', zIndex: 6 }} />
          </div>
        </div>
      </div>
      {label && (
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: -h * 0.105, textAlign: 'center' }}>
          <span style={{ display: 'inline-block', padding: '6px 16px', borderRadius: 99, background: light ? 'rgb(15 23 42 / .07)' : 'rgb(255 255 255 / .12)', color: light ? '#334155' : '#e2e8f0', fontSize: 22, fontWeight: 700, letterSpacing: 1, boxShadow: light ? 'inset 0 0 0 1px rgb(15 23 42 / .14)' : 'inset 0 0 0 1px rgb(255 255 255 / .2)' }}>{label}</span>
        </div>
      )}
    </div>
  );
}

/** A full-bleed screenshot inside a phone, drifting a little so it never looks frozen. */
export function ScreenShot({ src, t = 0, zoom = 0.04 }: { src: string; t?: number; zoom?: number }) {
  const k = Math.min(1, t / 9000);
  return <img src={`/guide/screens/${src}.jpg`} alt="" draggable={false} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', transform: `scale(${1 + zoom * k})`, transformOrigin: '50% 30%' }} />;
}
