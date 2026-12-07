import { appear, easeOut, Stage } from '@/features/marketing/video/art';
import { CyberBackdrop } from '@/features/marketing/video/cyber';
import { SECURITY_CHAPTERS } from '@/features/marketing/video/security.chapters';
import type { SceneVideoDef } from '@/features/marketing/video/SceneVideo';

/**
 * "How Skool EdTech keeps a school safe" as a film (1280 × 720): the same chapters as the page section, with
 * the 3D picture on the right. The recorder plays it at /watch/security and writes the MP4.
 */

const BG = 'radial-gradient(900px 520px at 70% 30%, rgb(255 107 0 / .18), transparent 62%), radial-gradient(700px 420px at 10% 90%, rgb(82 102 123 / .4), transparent 60%), linear-gradient(160deg,#0b1426 0%,#16233f 55%,#1f2f46 100%)';
const SPEED = 1.1;

export const SECURITY_FILM: SceneVideoDef = {
  id: 'security',
  title: 'How Skool EdTech keeps a school safe',
  scenes: SECURITY_CHAPTERS.map((c, idx) => ({
    say: '',
    cap: c.cap,
    min: c.ms / SPEED,
    render: ({ t: rt }: { t: number; d: number }) => {
      const t = rt * SPEED;
      const out = 1 - easeOut((t - (c.ms - 450)) / 450);
      return (
        <Stage bg={BG}>
          <CyberBackdrop t={t} seed={idx + 1} shade />
          <div style={{ position: 'absolute', left: 84, top: 150, width: 560, opacity: out }}>
            <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: 3, color: '#fdba74', opacity: appear(t, 100) }}>{String(idx + 1).padStart(2, '0')} / {SECURITY_CHAPTERS.length}</div>
            <div style={{ marginTop: 14, fontSize: 50, fontWeight: 800, color: '#fff', lineHeight: 1.12, letterSpacing: -1, opacity: appear(t, 250, 600), transform: `translateY(${(1 - appear(t, 250, 600)) * 24}px)` }}>{c.head}</div>
            <div style={{ marginTop: 18, fontSize: 24, lineHeight: 1.45, color: '#cbd5e1', opacity: appear(t, 700, 600) }}>{c.text}</div>
          </div>
          <div style={{ position: 'absolute', left: 690, top: 28, width: 560, height: 640, opacity: out, transform: 'scale(0.9)', transformOrigin: 'top center' }}>{c.visual(t)}</div>
        </Stage>
      );
    },
  })),
};
