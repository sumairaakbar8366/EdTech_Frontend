import { Check, Fingerprint, GraduationCap, MapPin, ScanFace, ShieldX, WifiOff, X } from 'lucide-react';
import type { ReactNode } from 'react';
import { BRAND_LOGO_SRC, BRAND_MARK_SRC } from '@/components/brand/BrandLogo';
import { appear, clamp, easeInOut, easeOut, lerp, pop } from '@/features/marketing/video/art';
import { ScreenShot, type PhoneKind } from '@/features/marketing/video/phone3d';

/**
 * The story of "Skool EdTech on your phone", told in chapters. The same chapters drive the page section
 * (phones that move on their own and follow the pointer) and the film that is recorded to MP4.
 * Each chapter says what is on the phone(s) as a function of the time into it.
 */

/** How much faster than the chapter timings below the story plays (the chapters are written in "slow" time). */
export const SPEED = 1.25;

export const WALL = 'linear-gradient(170deg,#2b3d63 0%,#14213d 55%,#0b1426 100%)';

/** The inner width of a phone's screen, for scaling the 280-wide design canvas into it. */
export const screenW = (kind: PhoneKind, w: number) => w - 2 * Math.round(w * (kind === 'ios' ? 0.034 : 0.028));

/** A 280 × 640 design canvas scaled to the phone's screen: one set of numbers fits every phone size. */
export function Canvas({ kind, w, bg, children }: { kind: PhoneKind; w: number; bg?: string; children: ReactNode }) {
  const s = screenW(kind, w) / 280;
  return (
    <div style={{ position: 'absolute', inset: 0, background: bg ?? '#fff' }}>
      <div style={{ width: 280, height: 640, transform: `scale(${s})`, transformOrigin: '0 0', position: 'relative' }}>{children}</div>
    </div>
  );
}

const Logo = ({ size, o = 1, rot = 0, scale = 1 }: { size: number; o?: number; rot?: number; scale?: number }) => (
  <img src={BRAND_LOGO_SRC} alt="" draggable={false} style={{ width: size, height: size, opacity: o, transform: `rotate(${rot}deg) scale(${scale})`, objectFit: 'contain' }} />
);

export interface ScreenProps { kind: PhoneKind; w: number; t: number; side: 0 | 1 }

// --- Lock screen, home screen, welcome ----------------------------------------------------------

const NOTES = [
  { at: 1400, text: 'Ahmed Hassan was marked present · Grade 3 A' },
  { at: 2900, text: 'Fee receipt for September is ready' },
  { at: 4400, text: 'New homework: Mathematics, due Thursday' },
];

function LockScreen({ kind, w, t }: ScreenProps) {
  return (
    <Canvas kind={kind} w={w} bg={WALL}>
      <div style={{ position: 'absolute', top: 66, width: '100%', textAlign: 'center', color: '#fff' }}>
        <div style={{ fontSize: 15, opacity: 0.8 }}>Monday, 6 October</div>
        <div style={{ fontSize: 76, fontWeight: 300, lineHeight: 1.05, letterSpacing: -2 }}>9:41</div>
      </div>
      <div style={{ position: 'absolute', left: 14, right: 14, top: 300 }}>
        {NOTES.map((n, i) => {
          const o = clamp(pop(t, n.at));
          return (
            <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '10px 12px', marginBottom: 9, borderRadius: 18, background: 'rgb(255 255 255 / .86)', opacity: o, transform: `translateY(${(1 - o) * 26}px) scale(${0.94 + 0.06 * o})`, boxShadow: '0 8px 22px -10px rgb(0 0 0 / .5)' }}>
              <img src={BRAND_MARK_SRC} alt="" style={{ width: 34, height: 34, borderRadius: 9, background: '#fff', objectFit: 'contain' }} />
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: '#475569' }}>Skool EdTech</div>
                <div style={{ fontSize: 12.5, color: '#0f172a', lineHeight: 1.25 }}>{n.text}</div>
              </div>
            </div>
          );
        })}
      </div>
    </Canvas>
  );
}

const ICON_COLORS = ['#38bdf8', '#34d399', '#fbbf24', '#f472b6', '#a78bfa', '#fb7185', '#2dd4bf', '#94a3b8', '#60a5fa', '#f97316', '#4ade80', '#c084fc'];
const GRID = { left: 22, top: 84, cell: 62, gap: 14 };
const APP_CELL = { col: 1, row: 1 };

function HomeScreen({ kind, w, t }: ScreenProps) {
  const cx = GRID.left + APP_CELL.col * (GRID.cell + GRID.gap) + GRID.cell / 2;
  const cy = GRID.top + APP_CELL.row * (GRID.cell + GRID.gap + 16) + GRID.cell / 2;
  const tap = clamp((t - 2600) / 500);
  const launch = easeInOut((t - 3300) / 1500);
  return (
    <Canvas kind={kind} w={w} bg={WALL}>
      {Array.from({ length: 12 }, (_, i) => {
        const col = i % 4, row = Math.floor(i / 4);
        const isApp = col === APP_CELL.col && row === APP_CELL.row;
        const left = GRID.left + col * (GRID.cell + GRID.gap);
        const top = GRID.top + row * (GRID.cell + GRID.gap + 16);
        return (
          <div key={i} style={{ position: 'absolute', left, top, width: GRID.cell, textAlign: 'center', opacity: clamp(appear(t, 200 + i * 70, 400)) }}>
            {isApp ? (
              <img src={BRAND_MARK_SRC} alt="" style={{ width: GRID.cell, height: GRID.cell, borderRadius: 16, background: '#fff', objectFit: 'contain', transform: `scale(${1 - 0.12 * Math.sin(tap * Math.PI)})`, boxShadow: '0 10px 24px -8px rgb(0 0 0 / .6)' }} />
            ) : (
              <div style={{ width: GRID.cell, height: GRID.cell, borderRadius: 16, background: ICON_COLORS[i % ICON_COLORS.length], opacity: 0.85 }} />
            )}
            <div style={{ marginTop: 5, fontSize: 10.5, color: '#fff', fontWeight: 700 }}>{isApp ? 'Skool EdTech' : ''}</div>
          </div>
        );
      })}
      {t > 2500 && t < 3500 && <span style={{ position: 'absolute', left: cx - 30, top: cy - 30, width: 60, height: 60, borderRadius: 99, background: 'rgb(255 255 255 / .55)', transform: `scale(${0.4 + tap * 1.1})`, opacity: 1 - tap * 0.8 }} />}
      {launch > 0 && (
        <div style={{ position: 'absolute', inset: 0, background: '#fff', transformOrigin: `${cx}px ${cy}px`, transform: `scale(${lerp(GRID.cell / 280, 1, launch)})`, borderRadius: lerp(16, 0, launch) * 3, opacity: clamp(launch * 3), overflow: 'hidden', display: 'grid', placeItems: 'center' }}>
          <Logo size={220} o={launch} scale={0.7 + 0.3 * launch} />
        </div>
      )}
    </Canvas>
  );
}

const WELCOME = [
  { label: 'Login', sub: 'Sign in to your school', at: 1500, tone: '#ea580c' },
  { label: 'Sign up', sub: 'Create your account', at: 2200, tone: '#52667b' },
  { label: 'Register your school', sub: 'Start a free trial', at: 2900, tone: '#14213d' },
];

function WelcomeScreen({ kind, w, t }: ScreenProps) {
  const zoom = 0.82 + 0.22 * easeOut(t / 1800);
  return (
    <Canvas kind={kind} w={w} bg="#ffffff">
      <div style={{ position: 'absolute', top: 54, width: '100%', display: 'grid', placeItems: 'center' }}>
        <Logo size={150} o={appear(t, 0, 700)} scale={zoom} rot={(1 - easeOut(t / 1400)) * -6} />
      </div>
      <div style={{ position: 'absolute', left: 20, right: 20, top: 250 }}>
        {WELCOME.map((c) => {
          const p = easeOut((t - c.at) / 600);
          return (
            <div key={c.label} style={{ marginBottom: 14, padding: '16px 16px', borderRadius: 18, background: '#fff', borderLeft: `6px solid ${c.tone}`, boxShadow: '0 14px 28px -16px rgb(15 23 42 / .5)', opacity: p, transformOrigin: '50% 100%', transform: `perspective(500px) rotateX(${(1 - p) * -55}deg) translateY(${(1 - p) * 20}px)` }}>
              <div style={{ fontSize: 17, fontWeight: 800, color: '#0f172a' }}>{c.label}</div>
              <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>{c.sub}</div>
            </div>
          );
        })}
      </div>
    </Canvas>
  );
}

// --- Attendance: fingerprint / face, location, and "no proxy" ------------------------------------

const GREEN = '#059669';
const RED = '#dc2626';

/** The scan ring: a sweep while it reads, then the answer. */
function ScanRing({ kind, t, ok, start = 900, end = 3000 }: { kind: PhoneKind; t: number; ok: boolean; start?: number; end?: number }) {
  const scan = clamp((t - start) / (end - start));
  const done = easeOut((t - end) / 450);
  const Icon = kind === 'ios' ? ScanFace : Fingerprint;
  const tone = done > 0 ? (ok ? GREEN : RED) : '#ea580c';
  const sweep = ((t - start) / 600) % 1;
  return (
    <div style={{ position: 'relative', width: 150, height: 150, margin: '0 auto' }}>
      <div style={{ position: 'absolute', inset: 0, borderRadius: 99, border: `5px solid ${tone}`, opacity: 0.25 + 0.75 * clamp(scan + done), boxShadow: scan > 0 && done === 0 ? `0 0 ${14 + 12 * Math.sin(t / 120)}px ${tone}` : 'none' }} />
      <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', color: tone }}>
        {done > 0 ? (ok ? <Check size={78} strokeWidth={3.2} style={{ transform: `scale(${0.5 + 0.5 * done})` }} /> : <X size={78} strokeWidth={3.2} style={{ transform: `scale(${0.5 + 0.5 * done})` }} />) : <Icon size={78} strokeWidth={1.6} />}
      </div>
      {scan > 0 && scan < 1 && <div style={{ position: 'absolute', left: 18, right: 18, top: 18 + sweep * 114, height: 3, borderRadius: 3, background: tone, boxShadow: `0 0 12px ${tone}`, opacity: 0.9 }} />}
    </div>
  );
}

export function BiometricScreen({ kind, w, t }: ScreenProps) {
  const done = easeOut((t - 3000) / 450);
  return (
    <Canvas kind={kind} w={w} bg="#f8fafc">
      <div style={{ position: 'absolute', top: 58, left: 0, right: 0, textAlign: 'center' }}>
        <div style={{ fontSize: 22, fontWeight: 800, color: '#0f172a' }}>Check in</div>
        <div style={{ fontSize: 13, color: '#64748b', marginTop: 3 }}>Ayesha Khan · Teacher</div>
      </div>
      <div style={{ position: 'absolute', top: 190, left: 0, right: 0 }}><ScanRing kind={kind} t={t} ok /></div>
      <div style={{ position: 'absolute', top: 380, left: 20, right: 20, textAlign: 'center' }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: done > 0 ? GREEN : '#475569' }}>{done > 0 ? 'Verified on this phone' : kind === 'ios' ? 'Look at the phone…' : 'Touch the sensor…'}</div>
        <div style={{ marginTop: 14, padding: '12px 14px', borderRadius: 14, background: '#fff', boxShadow: '0 8px 20px -12px rgb(15 23 42 / .5)', opacity: done, transform: `translateY(${(1 - done) * 14}px)`, fontSize: 13, color: '#0f172a' }}>
          Checked in at <b>8:02 AM</b><div style={{ fontSize: 11.5, color: '#64748b', marginTop: 2 }}>Your fingerprint or face never leaves this phone</div>
        </div>
      </div>
    </Canvas>
  );
}

function GpsScreen({ kind, w, t }: ScreenProps) {
  const p = easeInOut((t - 1000) / 3800);
  const inside = p > 0.985;
  const px = lerp(46, 176, p), py = lerp(452, 312, p);
  const flash = easeOut((t - 4800) / 500);
  return (
    <Canvas kind={kind} w={w} bg="#e9efe7">
      {/* a quiet map */}
      {[[-20, 120, 330, 22, -14], [-10, 330, 340, 18, 8], [60, -10, 18, 560, 6], [190, -10, 22, 560, -10]].map(([x, y, bw, bh, r], i) => (
        <div key={i} style={{ position: 'absolute', left: x, top: y, width: bw, height: bh, background: '#fff', borderRadius: 9, transform: `rotate(${r}deg)`, opacity: 0.9 }} />
      ))}
      <div style={{ position: 'absolute', left: 205, top: 360, width: 64, height: 54, borderRadius: 8, background: '#cfe3c8' }} />
      <div style={{ position: 'absolute', left: 14, top: 74, width: 70, height: 44, borderRadius: 8, background: '#d8e2ea' }} />
      <div style={{ position: 'absolute', top: 52, left: 0, right: 0, textAlign: 'center', fontSize: 22, fontWeight: 800, color: '#0f172a' }}>Check in</div>
      {/* the school's area */}
      <div style={{ position: 'absolute', left: 140 - 86, top: 262 - 86, width: 172, height: 172, borderRadius: 99, border: `3px dashed ${inside ? GREEN : '#ea580c'}`, background: inside ? 'rgb(5 150 105 / .16)' : 'rgb(234 88 12 / .12)' }} />
      <div style={{ position: 'absolute', left: 140 - 22, top: 262 - 22 - 2, width: 44, height: 44, borderRadius: 14, background: '#fff', display: 'grid', placeItems: 'center', boxShadow: '0 8px 18px -8px rgb(0 0 0 / .5)' }}><GraduationCap size={26} color="#14213d" /></div>
      <div style={{ position: 'absolute', left: 140 - 40, top: 262 - 46, width: 80, textAlign: 'center', fontSize: 11, fontWeight: 800, color: '#14213d' }}>SCHOOL</div>
      {/* you */}
      <span style={{ position: 'absolute', left: px - 24, top: py - 24, width: 48, height: 48, borderRadius: 99, background: `${inside ? GREEN : RED}33`, transform: `scale(${1 + 0.35 * Math.sin(t / 260)})` }} />
      <MapPin size={36} style={{ position: 'absolute', left: px - 18, top: py - 34 }} color={inside ? GREEN : RED} fill={inside ? '#bbf7d0' : '#fecaca'} />
      {/* the answer */}
      <div style={{ position: 'absolute', left: 16, right: 16, top: 496, padding: '14px 16px', borderRadius: 18, background: '#fff', boxShadow: '0 16px 30px -16px rgb(15 23 42 / .6)', borderLeft: `6px solid ${inside ? GREEN : RED}` }}>
        <div style={{ fontSize: 16, fontWeight: 800, color: inside ? GREEN : RED }}>{inside ? 'You are at school' : 'Outside the school area'}</div>
        <div style={{ fontSize: 12.5, color: '#475569', marginTop: 2 }}>{inside ? 'Check-in is allowed' : 'Check-in is blocked'}</div>
        <div style={{ marginTop: 10, padding: '10px 0', borderRadius: 12, textAlign: 'center', fontSize: 14, fontWeight: 800, color: '#fff', background: inside ? GREEN : '#94a3b8', transform: `scale(${1 + 0.05 * flash * (1 - flash)})` }}>{inside ? 'CHECK IN' : 'NOT AVAILABLE HERE'}</div>
      </div>
    </Canvas>
  );
}

/** Side 0: a friend trying to check in for someone. Side 1: the teacher herself. */
function ProxyScreen({ kind, w, t, side }: ScreenProps) {
  const ok = side === 1;
  const done = easeOut((t - 3000) / 450);
  const shake = !ok && done > 0 && done < 1 ? Math.sin(t / 28) * 7 * (1 - done) : 0;
  return (
    <Canvas kind={kind} w={w} bg="#f8fafc">
      <div style={{ position: 'absolute', top: 58, left: 0, right: 0, textAlign: 'center' }}>
        <div style={{ fontSize: 22, fontWeight: 800, color: '#0f172a' }}>Check in</div>
        <div style={{ fontSize: 13, color: '#64748b', marginTop: 3 }}>{ok ? 'Ayesha Khan · her own phone' : 'Ayesha Khan · a friend’s phone'}</div>
      </div>
      <div style={{ position: 'absolute', top: 190, left: 0, right: 0, transform: `translateX(${shake}px)` }}><ScanRing kind={kind} t={t} ok={ok} /></div>
      <div style={{ position: 'absolute', top: 380, left: 20, right: 20, textAlign: 'center' }}>
        <div style={{ fontSize: 16, fontWeight: 800, color: done > 0 ? (ok ? GREEN : RED) : '#475569' }}>{done > 0 ? (ok ? 'Verified' : 'Not recognised') : 'Checking…'}</div>
        <div style={{ marginTop: 14, padding: '12px 14px', borderRadius: 14, background: ok ? '#ecfdf5' : '#fef2f2', opacity: done, transform: `translateY(${(1 - done) * 14}px)`, fontSize: 13, color: '#0f172a', display: 'flex', gap: 10, alignItems: 'center', textAlign: 'left' }}>
          {ok ? <Check size={22} color={GREEN} /> : <ShieldX size={22} color={RED} />}
          <span>{ok ? 'Attendance marked at 8:02 AM' : 'Attendance was not marked: this is not Ayesha’s approved phone and fingerprint'}</span>
        </div>
      </div>
    </Canvas>
  );
}

function OfflineScreen({ kind, w, t }: ScreenProps) {
  const off = easeOut((t - 1500) / 500) * (1 - easeOut((t - 4300) / 500));
  const back = easeOut((t - 4600) / 500) * (1 - easeOut((t - 6800) / 500));
  return (
    <Canvas kind={kind} w={w} bg="#fff">
      <ScreenShotFill src="m-parent" t={t} />
      <div style={{ position: 'absolute', left: 12, right: 12, top: 60, padding: '12px 14px', borderRadius: 16, background: '#0f172a', color: '#fff', display: 'flex', gap: 10, alignItems: 'center', opacity: off, transform: `translateY(${(1 - off) * -20}px)`, boxShadow: '0 14px 26px -12px rgb(0 0 0 / .6)' }}>
        <WifiOff size={22} color="#fbbf24" /><span style={{ fontSize: 13 }}><b>You are offline.</b> Keep working; changes are sent later.</span>
      </div>
      <div style={{ position: 'absolute', left: 12, right: 12, top: 60, padding: '12px 14px', borderRadius: 16, background: GREEN, color: '#fff', display: 'flex', gap: 10, alignItems: 'center', opacity: back, transform: `translateY(${(1 - back) * -20}px)`, boxShadow: '0 14px 26px -12px rgb(0 0 0 / .6)' }}>
        <Check size={22} /><span style={{ fontSize: 13 }}><b>Back online.</b> Everything is up to date.</span>
      </div>
    </Canvas>
  );
}

/** The strip every phone has at the top: the time at the left, signal and battery at the right, clear of the camera and the rounded corners. */
const STATUS_H = 34;
const StatusBar = () => (
  <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: STATUS_H, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '4px 30px 0', fontSize: 12.5, fontWeight: 700, color: '#0f172a' }}>
    <span>9:41</span>
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
      <span style={{ display: 'inline-flex', alignItems: 'flex-end', gap: 1.5, height: 10 }}>{[4, 6, 8, 10].map((h) => <i key={h} style={{ width: 2.5, height: h, background: '#0f172a', borderRadius: 1 }} />)}</span>
      <span style={{ position: 'relative', width: 22, height: 11, border: '1.5px solid #0f172a', borderRadius: 3.5, padding: 1 }}><i style={{ display: 'block', width: '78%', height: '100%', background: '#0f172a', borderRadius: 1.5 }} /></span>
    </span>
  </div>
);

/**
 * A screenshot in the 280 × 640 canvas. The picture keeps its own proportions below a status bar, so nothing at
 * its top (the title, the bell and the menu buttons) is cut off by the camera or the rounded corners.
 */
const ScreenShotFill = ({ src, t }: { src: string; t: number }) => (
  <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: '#fff' }}>
    <StatusBar />
    <div style={{ position: 'absolute', left: 0, right: 0, top: STATUS_H, bottom: 0, overflow: 'hidden' }}>
      <ScreenShot src={src} t={t} zoom={0.015} />
    </div>
  </div>
);

// --- The chapters ------------------------------------------------------------------------------

export interface Chapter {
  id: string;
  /** Short caption (also the slide's label). */
  cap: string;
  head: string;
  text: string;
  ms: number;
  /** Two phones (Android + iPhone) or one. */
  layout: 'pair' | 'single';
  /** For a single phone: which one. */
  kind?: PhoneKind;
  labels?: [string, string];
  screen: (p: ScreenProps) => ReactNode;
}

const shot = (src: string) => ({ kind, w, t }: ScreenProps) => <Canvas kind={kind} w={w}><ScreenShotFill src={src} t={t} /></Canvas>;

const SLIDES: { img: string; cap: string; head: string; text: string }[] = [
  { img: 'm-p-dash', cap: 'Parents', head: 'Every child, side by side', text: 'Parents see attendance, fees and the latest result for each child, on one screen.' },
  { img: 'm-attendance', cap: 'Attendance', head: 'Attendance at a glance', text: 'Present, late and absent, with the recent classes listed day by day.' },
  { img: 'm-p-fees', cap: 'Fees', head: 'Fees and receipts', text: 'See what is due and keep every receipt in one place.' },
  { img: 'm-p-results', cap: 'Results', head: 'Results, as they are published', text: 'Marks and grades appear as soon as the school publishes them.' },
  { img: 'm-p-homework', cap: 'Homework', head: 'Homework, never missed', text: 'What is set, what is due, and what is already handed in.' },
];

export const CHAPTERS: Chapter[] = [
  { id: 'intro', cap: 'Your school in your pocket', head: 'Your whole school, in your pocket', text: 'Skool EdTech on Android and iPhone: the same screens as the website, plus a few things only a phone can do.', ms: 8000, layout: 'pair', screen: (p) => <LockScreen {...p} /> },
  { id: 'open', cap: 'Tap the icon and the app opens', head: 'Tap the icon. That’s it.', text: 'On Android, install the app file once. On iPhone, add the site to your Home Screen. After that it opens like any app.', ms: 8000, layout: 'pair', screen: (p) => <HomeScreen {...p} /> },
  { id: 'welcome', cap: 'Login, sign up, or register your school', head: 'One app for every role', text: 'Owner, administrator, principal, accountant, teacher, staff, student and parent: everyone signs in from the same place.', ms: 7000, layout: 'pair', screen: (p) => <WelcomeScreen {...p} /> },
  ...SLIDES.map((s, i): Chapter => ({ id: `slide-${i}`, cap: s.cap, head: s.head, text: s.text, ms: 6500, layout: 'single', kind: i % 2 === 0 ? 'android' : 'ios', screen: shot(s.img) })),
  { id: 'bio', cap: 'Fingerprint and face attendance', head: 'Fingerprint or face attendance', text: 'Teachers check in with a fingerprint or a face scan. The check happens on the phone itself, and the fingerprint or face never leaves it.', ms: 8500, layout: 'pair', labels: ['FINGERPRINT', 'FACE'], screen: (p) => <BiometricScreen {...p} /> },
  { id: 'gps', cap: 'Check-in only works at school', head: 'Only at school', text: 'Check-in is confirmed with the phone’s location. Outside the school’s area it simply does not go through.', ms: 8500, layout: 'single', kind: 'ios', screen: (p) => <GpsScreen {...p} /> },
  { id: 'proxy', cap: 'No proxy attendance', head: 'No proxy attendance', text: 'Every check-in needs the teacher’s own approved phone and her own fingerprint or face. A friend cannot mark attendance for her.', ms: 8500, layout: 'pair', labels: ['A FRIEND', 'THE TEACHER'], screen: (p) => <ProxyScreen {...p} /> },
  { id: 'offline', cap: 'Works offline, always up to date', head: 'Works when the signal drops', text: 'Keep working offline; changes are sent when you are back online. Every update to the website shows in the app at once.', ms: 7500, layout: 'single', kind: 'android', screen: (p) => <OfflineScreen {...p} /> },
  { id: 'get', cap: 'Android: download the app. iPhone: add to Home Screen', head: 'Get Skool EdTech on your phone', text: 'Android: download the app and install it. iPhone: open the site in Safari and add it to your Home Screen.', ms: 8000, layout: 'pair', screen: (p) => <ScreenShotFill2 {...p} /> },
];

/** The closing chapter's phones: two real screens. */
function ScreenShotFill2({ kind, w, t, side }: ScreenProps) {
  return <Canvas kind={kind} w={w}><ScreenShotFill src={side === 0 ? 'm-p-dash' : 'm-attendance'} t={t} /></Canvas>;
}

export const TOTAL_MS = CHAPTERS.reduce((a, c) => a + c.ms, 0);

/** The chapter at a time on the whole timeline, and how far into it that time is. */
export function chapterAt(time: number): { i: number; t: number; start: number } {
  let start = 0;
  for (let i = 0; i < CHAPTERS.length; i++) {
    const c = CHAPTERS[i]!;
    if (time < start + c.ms || i === CHAPTERS.length - 1) return { i, t: time - start, start };
    start += c.ms;
  }
  return { i: 0, t: 0, start: 0 };
}

export const CHAPTER_STARTS = CHAPTERS.map((_, i) => CHAPTERS.slice(0, i).reduce((a, c) => a + c.ms, 0));
export const SHOTS = [...SLIDES.map((s) => s.img), 'm-parent', 'm-p-dash', 'm-attendance'];
