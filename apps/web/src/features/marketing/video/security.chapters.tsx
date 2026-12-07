import { ArrowRight, Check, FileText, Fingerprint, KeyRound, Lock, ShieldCheck, X } from 'lucide-react';
import { useContext, type ReactNode } from 'react';
import { COMPANY_ADDRESS, COMPANY_PHONE, SPONSOR_NAME } from '@/config/brand';
import { appear, clamp, easeOut, lerp, rnd } from '@/features/marketing/video/art';
import { BiometricScreen } from '@/features/marketing/video/phone.chapters';
import { Phone3D } from '@/features/marketing/video/phone3d';
import { CyberLight, HoloShield } from '@/features/marketing/video/cyber';
import { AMBER, Box3D, GREEN, RED, STEEL, Tag, type Palette } from '@/features/marketing/video/solid3d';

/**
 * "How Skool EdTech keeps a school safe", told in chapters with 3D pictures. The same chapters drive the page
 * section and the film recorded to MP4. Every claim here is something the product does.
 */

export interface SecurityChapter { id: string; cap: string; head: string; text: string; ms: number; visual: (t: number) => ReactNode }

const sw = (t: number, k = 0) => Math.sin(t / 1500 + k);

function Depth({ t }: { t: number }) {
  const layers = ['HTTPS and security headers', 'Rate limits and sign-in lock', 'Input validation', 'Role permissions', 'Row-level security in the database'];
  const cycle = t % 9000;
  const good = clamp((cycle - 600) / 3600);
  const bad = clamp((cycle - 4800) / 1800);
  const ys = layers.map((_, i) => 140 + i * 84);
  const passed = (i: number) => cycle < 4600 && good * 4 > i;
  const stoppedAt = 2;
  return (
    <>
      {layers.map((n, i) => (
        <Box3D key={n} x={70} y={ys[i]!} w={420} h={54} d={46} rotX={-14} rotY={-8} o={clamp(appear(t, i * 160, 450))} colors={i === 4 ? GREEN : STEEL} glow={passed(i) ? 'rgb(52 211 153 / .35)' : cycle > 6400 && i === stoppedAt ? 'rgb(220 38 38 / .4)' : undefined}
          front={<span style={{ color: '#fff', fontWeight: 800, fontSize: 17, letterSpacing: 0.2 }}><span style={{ opacity: 0.6, marginRight: 8 }}>{i + 1}</span>{n}</span>} />
      ))}
      {cycle < 4600 && <span style={{ position: 'absolute', left: 272, top: lerp(70, 590, easeOut(good)), width: 18, height: 18, borderRadius: 99, background: '#34d399', boxShadow: '0 0 18px #34d399' }} />}
      {cycle >= 4600 && <span style={{ position: 'absolute', left: 272, top: lerp(70, ys[stoppedAt]! - 14, easeOut(bad)), width: 18, height: 18, borderRadius: 99, background: '#ef4444', boxShadow: '0 0 18px #ef4444', opacity: cycle > 7600 ? 0.25 : 1 }} />}
      <Tag x={280} y={60} o={appear(t, 700)}>{cycle < 4600 ? 'A normal request' : 'A malformed request'}</Tag>
      {cycle > 6400 && cycle < 8800 && <Tag x={280} y={ys[stoppedAt]! + 62} tone="red" o={easeOut((cycle - 6400) / 300)}><X size={14} style={{ display: 'inline', marginRight: 5 }} />Stopped at layer 3</Tag>}
      {cycle < 4600 && good > 0.97 && <Tag x={280} y={ys[4]! + 66} tone="green"><Check size={14} style={{ display: 'inline', marginRight: 5 }} />Served: only this school’s rows</Tag>}
    </>
  );
}

function Vaults({ t }: { t: number }) {
  const p = (t % 4800) / 4800;
  const hit = p > 0.55;
  const xs = [26, 214, 402];
  return (
    <>
      <Tag x={280} y={60} tone="orange" o={appear(t, 200)}>One rule, set inside the database</Tag>
      {['A', 'B', 'C'].map((n, i) => (
        <Box3D key={n} x={xs[i]!} y={170 + sw(t, i) * 5} w={130} h={130} d={110} rotX={-16} rotY={-24 + sw(t, i) * 6} glow={i === 1 && hit ? 'rgb(220 38 38 / .4)' : 'rgb(45 212 191 / .22)'} front={<Lock size={48} color="#fff" strokeWidth={2.2} />} colors={i === 1 && hit ? RED : STEEL} o={clamp(appear(t, 300 + i * 200, 500))} />
      ))}
      {['School A', 'School B', 'School C'].map((n, i) => <Tag key={n} x={xs[i]! + 65} y={330}>{n}</Tag>)}
      <span style={{ position: 'absolute', left: lerp(80, 264, Math.min(1, p / 0.55)), top: 222, width: 16, height: 16, borderRadius: 99, background: '#ff6b00', boxShadow: '0 0 18px #ff6b00', opacity: appear(t, 900) * (p < 0.55 ? 1 : 0) }} />
      {hit && <Tag x={280} y={128} tone="red" o={easeOut((p - 0.55) / 0.08)}><X size={14} style={{ display: 'inline', marginRight: 5 }} />School A asks for School B’s rows: none returned</Tag>}
      <Box3D x={50} y={420} w={460} h={64} d={90} rotX={-20} rotY={-8} colors={GREEN} glow="rgb(52 211 153 / .22)" o={appear(t, 1400)} front={<span style={{ color: '#fff', fontWeight: 800, fontSize: 19 }}>PostgreSQL · row-level security, forced</span>} />
      <Tag x={280} y={540} tone="green" o={appear(t, 2600)}><Check size={14} style={{ display: 'inline', marginRight: 5 }} />Enforced below the application</Tag>
      <Tag x={280} y={590} o={appear(t, 3400)}>The app’s database role cannot bypass it</Tag>
    </>
  );
}

function SignIn({ t }: { t: number }) {
  const dots = Math.min(6, Math.floor(Math.max(0, t - 4600) / 380));
  const cells = Array.from({ length: 16 }, (_, i) => rnd(Math.floor(t / 140) * 16 + i) > 0.45);
  return (
    <>
      <Box3D x={14} y={150} w={120} h={120} d={70} rotX={-14} rotY={-18} o={appear(t, 200)} colors={STEEL} front={<div style={{ textAlign: 'center' }}><KeyRound size={42} color="#fff" /><div style={{ color: '#fff', fontWeight: 800, fontSize: 17, marginTop: 4 }}>Password</div></div>} />
      <span style={{ position: 'absolute', left: 146, top: 192, opacity: appear(t, 900), color: '#fb923c' }}><ArrowRight size={34} /></span>
      <Box3D x={216} y={130} w={130} h={160} d={90} rotX={-14} rotY={-18 + sw(t) * 6} o={appear(t, 900)} colors={GREEN} glow="rgb(52 211 153 / .3)" front={<div style={{ textAlign: 'center' }}><ShieldCheck size={46} color="#fff" strokeWidth={1.8} /><div style={{ color: '#fff', fontWeight: 800, fontSize: 19, marginTop: 4 }}>Argon2id</div><div style={{ color: '#d1fae5', fontSize: 13, marginTop: 2 }}>memory-hard</div></div>} />
      <span style={{ position: 'absolute', left: 358, top: 192, opacity: appear(t, 1800), color: '#fb923c' }}><ArrowRight size={34} /></span>
      <Box3D x={426} y={150} w={120} h={120} d={70} rotX={-14} rotY={-18} o={appear(t, 1800)} colors={STEEL} front={
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 16px)', gap: 6 }}>
          {cells.map((on, i) => <span key={i} style={{ width: 16, height: 16, borderRadius: 4, background: on ? '#5eead4' : '#1e3a5f', boxShadow: on ? '0 0 8px #5eead4' : 'none' }} />)}
        </div>} />
      <Tag x={76} y={310} o={appear(t, 700)}>What you type</Tag>
      <Tag x={481} y={310} o={appear(t, 2200)}>What is kept</Tag>
      <Tag x={280} y={375} tone="green" o={appear(t, 3000)}>Cannot be turned back into your password</Tag>
      <div style={{ position: 'absolute', left: 140, top: 440, width: 280, display: 'flex', gap: 10, justifyContent: 'center', opacity: appear(t, 4300) }}>
        {Array.from({ length: 6 }, (_, i) => <span key={i} style={{ width: 38, height: 46, borderRadius: 10, background: '#fff', display: 'grid', placeItems: 'center', fontSize: 26, fontWeight: 800, color: '#0f172a', boxShadow: '0 10px 22px -12px rgb(0 0 0 / .5)', opacity: i < dots ? 1 : 0.45 }}>{i < dots ? '•' : ''}</span>)}
      </div>
      <Tag x={280} y={512} tone="orange" o={appear(t, 4300)}>Owner console: one-time code by email</Tag>
      <Tag x={280} y={562} o={appear(t, 5400)}>Same reply whether or not the account exists</Tag>
    </>
  );
}

function Sessions({ t }: { t: number }) {
  const cycle = t % 9500;
  const theft = cycle > 5600;
  const dead = cycle > 6800;
  const tok = (i: number, label: string, at: number, old: boolean) => (
    <Box3D key={label} x={30 + i * 180} y={170} w={120} h={74} d={34} rotX={-18} rotY={-14} o={clamp(appear(cycle, at, 500)) * (dead ? 0.35 : old ? 0.5 : 1)} colors={dead || (theft && !old) ? RED : STEEL}
      front={<span style={{ color: '#fff', fontWeight: 800, fontSize: 18 }}>{label}</span>} />
  );
  return (
    <>
      <Tag x={280} y={96} tone="orange" o={appear(t, 300)}>Refresh token, one use each</Tag>
      {tok(0, 'token 1', 600, true)}
      {tok(1, 'token 2', 2200, true)}
      {tok(2, 'token 3', 3800, false)}
      {[0, 1].map((i) => <span key={i} style={{ position: 'absolute', left: 156 + i * 180, top: 196, fontSize: 28, color: '#fb923c', opacity: appear(cycle, 1900 + i * 1600) }}>→</span>)}
      <Tag x={90} y={270} o={appear(cycle, 2400)}>used, replaced</Tag>
      <Tag x={270} y={270} o={appear(cycle, 4000)}>used, replaced</Tag>
      <Tag x={450} y={270} tone="green" o={appear(cycle, 4000)}>current</Tag>
      {theft && <Box3D x={190} y={380} w={140} h={74} d={34} rotX={-18} rotY={-12} o={appear(cycle, 5600)} colors={RED} front={<span style={{ color: '#fff', fontWeight: 800, fontSize: 17 }}>token 1 again</span>} />}
      {theft && <Tag x={280} y={490} tone="red" o={appear(cycle, 6000)}><X size={14} style={{ display: 'inline', marginRight: 5 }} />Reuse detected: treated as theft</Tag>}
      {dead && <Tag x={280} y={540} tone="red" o={appear(cycle, 6900)}>Whole session signed out</Tag>}
      <Tag x={280} y={590} o={appear(t, 1200)}>Short-lived access · refresh tokens kept only as a hash</Tag>
    </>
  );
}

function Lockout({ t }: { t: number }) {
  const n = Math.min(4, Math.floor(Math.max(0, t - 500) / 620));
  const locked = n >= 4;
  return (
    <>
      <Tag x={280} y={96} tone={locked ? 'red' : 'light'}>{locked ? 'Account paused' : `Wrong password ${n} of 4`}</Tag>
      <div style={{ position: 'absolute', left: 50, top: 150, width: 460, display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
        {Array.from({ length: 4 }, (_, i) => <span key={i} style={{ height: 78, borderRadius: 16, background: i < n ? '#dc2626' : '#e2e8f0', boxShadow: i < n ? '0 0 20px rgb(220 38 38 / .5)' : 'none', display: 'grid', placeItems: 'center', color: '#fff', fontWeight: 800, fontSize: 28 }}>{i < n ? '✕' : ''}</span>)}
      </div>
      <Box3D x={215} y={290} w={130} h={120} d={90} rotX={-14} rotY={-20 + sw(t) * 12} o={locked ? appear(t, 3000) : 0.35} colors={locked ? RED : STEEL} front={<Lock size={54} color="#fff" strokeWidth={2} />} />
      {locked && <Tag x={280} y={450} tone="red" o={appear(t, 3300)}>Cooling-off: paused for 15 minutes</Tag>}
      {locked && <Tag x={280} y={500} tone="orange" o={appear(t, 4200)}>The owner is emailed: “Was this you?”</Tag>}
      <Tag x={280} y={550} o={appear(t, 5200)}>Counted per account, not only per address</Tag>
      <Tag x={280} y={600} o={appear(t, 6000)}>So spread-out guessing does not get through</Tag>
    </>
  );
}

function Transport({ t }: { t: number }) {
  const chip = (x: number, y: number, label: string, at: number, tone: 'light' | 'green' | 'orange' = 'light') => <Tag x={x} y={y} tone={tone} o={appear(t, at)}>{label}</Tag>;
  return (
    <>
      <HoloShield x={150} y={50} w={260} t={t} o={appear(t, 200)} />
      {chip(86, 130, 'HTTPS only', 900, 'green')}
      {chip(476, 160, 'No framing by others', 1500)}
      {chip(78, 250, 'Scripts only from us', 2100)}
      {chip(484, 280, 'No content sniffing', 2700)}
      <Box3D x={50} y={440} w={110} h={96} d={70} rotX={-14} rotY={20} colors={STEEL} front={<span style={{ color: '#fff', fontWeight: 800, fontSize: 18 }}>Browser</span>} o={appear(t, 3300)} />
      <Box3D x={400} y={440} w={110} h={96} d={70} rotX={-14} rotY={-20} colors={STEEL} front={<span style={{ color: '#fff', fontWeight: 800, fontSize: 18 }}>Server</span>} o={appear(t, 3300)} />
      <div style={{ position: 'absolute', left: 170, top: 478, width: 220, height: 12, borderRadius: 8, background: 'linear-gradient(90deg,#34d399,#059669)', boxShadow: '0 0 16px rgb(52 211 153 / .6)', opacity: appear(t, 3500) }} />
      <span style={{ position: 'absolute', left: lerp(160, 346, ((t % 2400) / 2400)), top: 460, width: 46, height: 46, borderRadius: 99, background: '#fff', display: 'grid', placeItems: 'center', boxShadow: '0 12px 26px -10px rgb(0 0 0 / .6)', opacity: appear(t, 3500) }}><Lock size={22} color="#059669" /></span>
      <Tag x={280} y={580} tone="green" o={appear(t, 4200)}>Encrypted on every page</Tag>
    </>
  );
}

function Input({ t }: { t: number }) {
  const cycle = t % 9000;
  const phoneY = lerp(110, 520, easeOut((cycle - 500) / 1600));
  const roleY = cycle < 4600 ? lerp(110, 206, easeOut((cycle - 2600) / 900)) : lerp(206, 110, easeOut((cycle - 4600) / 1000));
  const packet = (x: number, label: string, y: number, c: Palette, o = 1) => (
    <Box3D x={x} y={y} w={120} h={56} d={34} rotX={-16} rotY={-14} o={o} colors={c} front={<span style={{ color: '#fff', fontWeight: 800, fontSize: 19 }}>{label}</span>} />
  );
  return (
    <>
      <Tag x={280} y={56} o={appear(t, 200)}>A request comes in</Tag>
      {packet(120, 'phone', phoneY, GREEN, cycle > 400 ? 1 : 0)}
      {packet(320, 'role', roleY, RED, cycle > 2400 ? 1 : 0)}
      <Box3D x={60} y={280} w={440} h={60} d={110} rotX={-20} rotY={-8} colors={STEEL} glow="rgb(45 212 191 / .25)" front={<span style={{ color: '#fff', fontWeight: 800, fontSize: 19, letterSpacing: 0.3 }}>List of allowed fields and types</span>} />
      {cycle > 1900 && <Tag x={180} y={560} tone="green" o={appear(cycle, 1900)}><Check size={14} style={{ display: 'inline', marginRight: 5 }} />Accepted</Tag>}
      {cycle > 3700 && cycle < 7600 && <Tag x={400} y={130} tone="red" o={appear(cycle, 3700, 300)}><X size={14} style={{ display: 'inline', marginRight: 5 }} />Refused: not allowed</Tag>}
      <Tag x={280} y={550} o={appear(t, 5200)}>A user cannot set their own role</Tag>
      <Tag x={280} y={600} tone="green" o={appear(t, 6000)}>Database calls are typed and parameterised</Tag>
    </>
  );
}

function Uploads({ t }: { t: number }) {
  const phase = appear(t, 2800);
  const doc = (x: number, name: string, ok: boolean, at: number) => (
    <>
      <Box3D x={x} y={150} w={200} h={160} d={16} rotX={-12} rotY={ok ? -18 : -14} o={appear(t, at)} colors={{ front: '#f8fafc', top: '#e2e8f0', side: '#94a3b8' }}
        front={<div style={{ textAlign: 'center' }}>
          <FileText size={46} color={ok ? '#0f766e' : '#b91c1c'} />
          <div style={{ marginTop: 8, fontSize: 20, fontWeight: 800, color: '#0f172a' }}>{name}</div>
        </div>} />
      <Tag x={x + 100} y={340} tone={ok ? 'green' : 'red'} o={phase}>{ok ? <><Check size={14} style={{ display: 'inline', marginRight: 5 }} />A real PDF</> : <><X size={14} style={{ display: 'inline', marginRight: 5 }} />A program in disguise</>}</Tag>
    </>
  );
  return (
    <>
      {doc(30, 'report.pdf', true, 300)}
      {doc(330, 'invoice.pdf', false, 700)}
      <Tag x={280} y={420} tone="orange" o={appear(t, 1600)}>The file’s contents decide, not its name</Tag>
      <Tag x={280} y={470} o={appear(t, 3600)}>Only PDF, PNG, JPEG, Word and MP4 are accepted</Tag>
      <Tag x={280} y={520} o={appear(t, 4400)}>Type and extension must agree</Tag>
    </>
  );
}

function Servers({ t }: { t: number }) {
  return (
    <>
      {[0, 1, 2, 3].map((i) => (
        <Box3D key={i} x={140} y={190 + i * 62 + (1 - easeOut((t - i * 160) / 600)) * -60} w={280} h={50} d={170} rotX={-20} rotY={-28} o={clamp(appear(t, i * 160, 400))} colors={STEEL}
          front={<div style={{ display: 'flex', alignItems: 'center', gap: 10, width: '100%', padding: '0 16px' }}>
            {Array.from({ length: 6 }, (_, j) => <span key={j} style={{ width: 10, height: 10, borderRadius: 99, background: Math.floor(t / 260 + i * 2 + j) % 5 === 0 ? '#fbbf24' : '#34d399', boxShadow: '0 0 8px currentColor' }} />)}
            <span style={{ marginLeft: 'auto', width: 70, height: 6, borderRadius: 3, background: 'rgb(255 255 255 / .25)' }} />
          </div>} />
      ))}
      <Tag x={280} y={118} tone="orange" o={appear(t, 700)}>Our own servers</Tag>
      <Tag x={280} y={500} o={appear(t, 1100)}>Run and watched by our own team</Tag>
    </>
  );
}

function Trail({ t }: { t: number }) {
  const rows: [string, string, string][] = [['#dc2626', 'Voided a fee payment', 'Accounts · 10:42'], ['#f59e0b', 'Changed a salary', 'Administrator · 09:15'], ['#f59e0b', 'Reset a password', 'Administrator · 09:02'], ['#0ea5e9', 'New sign-in (new device)', 'Parent · Yesterday']];
  return (
    <>
      {rows.map(([c, a, b], i) => (
        <Box3D key={a} x={60} y={160 + i * 84 + (1 - easeOut((t - i * 300) / 700)) * 50} w={440} h={62} d={26} rotX={-22} rotY={-14} o={clamp(appear(t, i * 300, 500))} colors={{ front: '#f8fafc', top: '#e2e8f0', side: '#94a3b8' }}
          front={<div style={{ display: 'flex', alignItems: 'center', gap: 14, width: '100%', padding: '0 20px' }}>
            <span style={{ width: 14, height: 14, borderRadius: 99, background: c, flexShrink: 0 }} />
            <span style={{ fontWeight: 800, color: '#0f172a', fontSize: 19 }}>{a}</span>
            <span style={{ marginLeft: 'auto', color: '#64748b', fontSize: 14 }}>{b}</span>
          </div>} />
      ))}
      <Tag x={280} y={520} tone="orange" o={appear(t, 1800)}>Who, what and when, in plain words</Tag>
    </>
  );
}

function Biometric({ t }: { t: number }) {
  return (
    <>
      <Phone3D light kind="android" x={160} y={70} w={240} rotY={-14 + sw(t) * 6} rotX={4}><BiometricScreen kind="android" w={240} t={t} side={0} /></Phone3D>
      <Tag x={110} y={190} o={appear(t, 900)}><Fingerprint size={14} style={{ display: 'inline', marginRight: 5 }} />Stays on the phone</Tag>
      <Tag x={470} y={330} tone="green" o={appear(t, 1800)}>Only the approved phone</Tag>
      <Tag x={110} y={470} o={appear(t, 2600)}>Only inside the school</Tag>
    </>
  );
}

function Roles({ t }: { t: number }) {
  const rows: [string, number, Palette][] = [['Administrator', 440, STEEL], ['Teacher', 270, GREEN], ['Parent', 150, AMBER]];
  return (
    <>
      {rows.map(([label, w, c], i) => (
        <Box3D key={label} x={60} y={170 + i * 110} w={w * easeOut((t - i * 300) / 800)} h={70} d={46} rotX={-20} rotY={-16} colors={c} front={<span style={{ color: '#fff', fontWeight: 800, fontSize: 20, whiteSpace: 'nowrap' }}>{label}</span>} />
      ))}
      <Tag x={280} y={520} o={appear(t, 1800)}>Each person sees only what their role allows</Tag>
    </>
  );
}

function Erase({ t }: { t: number }) {
  const gone = easeOut((t - 2200) / 600);
  const digits = '42101-3456789-1';
  const shown = digits.split('').map((c, i) => (c === '-' ? '-' : gone > i / digits.length && i < digits.length - 1 ? '•' : c)).join('');
  return (
    <>
      <Box3D x={110} y={200} w={340} h={190} d={14} rotX={-14} rotY={-18 + sw(t) * 6} colors={{ front: '#f8fafc', top: '#e2e8f0', side: '#94a3b8' }}
        front={<div style={{ width: '100%', padding: '0 24px' }}>
          <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: 2, color: '#64748b' }}>CNIC · CHECKED ONCE</div>
          <div style={{ marginTop: 8, fontFamily: 'ui-monospace, monospace', fontSize: 30, fontWeight: 800, color: '#0f172a' }}>{gone > 0.95 ? '•••••-•••••••-1' : shown}</div>
          <div style={{ marginTop: 10, height: 8, borderRadius: 4, background: '#e2e8f0' }}><div style={{ width: `${(1 - gone) * 100}%`, height: '100%', borderRadius: 4, background: '#0ea5e9' }} /></div>
        </div>} />
      <Tag x={280} y={440} tone="green" o={appear(t, 2600)}>Erased once the check is done</Tag>
      <Tag x={280} y={490} o={appear(t, 3200)}>Only the last 4 digits are kept</Tag>
    </>
  );
}

function Company({ t }: { t: number }) {
  const light = useContext(CyberLight);
  return (
    <>
      <HoloShield x={150} y={40} w={260} t={t} o={appear(t, 200)} />
      <Tag x={280} y={420} tone="orange" o={appear(t, 600)}>Powered by {SPONSOR_NAME}</Tag>
      <Tag x={280} y={472} o={appear(t, 1100)}>A real company in Karachi</Tag>
      <div style={{ position: 'absolute', left: 40, right: 40, top: 530, textAlign: 'center', fontSize: 16, lineHeight: 1.5, opacity: appear(t, 1600), color: light ? '#334155' : '#e2e8f0' }}>{COMPANY_ADDRESS}<br />{COMPANY_PHONE}</div>
    </>
  );
}

export const SECURITY_CHAPTERS: SecurityChapter[] = [
  { id: 'depth', cap: 'Defence in depth', head: 'Five layers between the internet and your data', text: 'No single check is trusted on its own. Every request passes transport security, rate limits, input validation and role permissions, and the database applies its own row-level security as the last gate. A request that fails any layer goes no further.', ms: 9500, visual: (t) => <Depth t={t} /> },
  { id: 'vaults', cap: 'Tenant isolation in the database', head: 'Tenant isolation is enforced by Postgres itself', text: 'Every school table carries a row-level security policy that is forced on, and the API connects as a database role that cannot bypass it. Each request sets its school inside a transaction, so a bug in the application cannot read another school’s rows. Our support team enters a school only in a clearly marked, recorded support session.', ms: 10500, visual: (t) => <Vaults t={t} /> },
  { id: 'signin', cap: 'Passwords and sign-in', head: 'Passwords hashed with Argon2id', text: 'Passwords are never stored, only an Argon2id hash, the memory-hard method built to resist cracking hardware. Even we cannot read them. The owner console also needs a one-time code sent by email, and unknown accounts get the same reply as known ones.', ms: 9500, visual: (t) => <SignIn t={t} /> },
  { id: 'sessions', cap: 'Rotating sessions with theft detection', head: 'Sessions that notice when a token is stolen', text: 'Access tokens are short-lived. Every refresh token works once and is replaced, and only its hash is stored. If an old token is presented again, that is treated as theft and the whole session is signed out.', ms: 9500, visual: (t) => <Sessions t={t} /> },
  { id: 'lockout', cap: 'Brute-force protection', head: 'Password guessing is stopped, even when spread out', text: 'After 4 wrong passwords, the account goes into a 15-minute cooling-off period, no matter how many different addresses the guesses come from. Its owner is emailed to confirm whether it was them, and one tap lifts the pause or secures the account. Sign-in and public forms are also rate limited per address.', ms: 9500, visual: (t) => <Lockout t={t} /> },
  { id: 'transport', cap: 'Transport security and headers', head: 'HTTPS everywhere, and hardened browser headers', text: 'Every page is served over HTTPS, and browsers are told to remember that. A strict Content Security Policy, anti-framing, no-sniff and permission headers close off the common browser-side attacks such as clickjacking and injected scripts.', ms: 9000, visual: (t) => <Transport t={t} /> },
  { id: 'input', cap: 'Input validation', head: 'Only what we expect is accepted', text: 'Every request body is checked against a strict list of allowed fields and types. An unexpected field, such as a user trying to set their own role, is refused with an error. Database access goes through a typed, parameterised layer, so what a user types is never run as a command.', ms: 9500, visual: (t) => <Input t={t} /> },
  { id: 'uploads', cap: 'Safe uploads', head: 'Files are checked by what they are, not what they are called', text: 'An uploaded file’s first bytes must match its claimed type, and the extension must agree. Only PDF, PNG, JPEG, Word and MP4 files are accepted, so a program renamed to .pdf is turned away.', ms: 8500, visual: (t) => <Uploads t={t} /> },
  { id: 'trail', cap: 'Audit trail', head: 'Every change leaves a trail', text: 'Who changed what, and when, is recorded in plain words. Risky actions such as deleted records, password resets, voided fees and salary changes stand out for the principal.', ms: 8000, visual: (t) => <Trail t={t} /> },
  { id: 'biometric', cap: 'Attendance only the right person can mark', head: 'Attendance only the right person can mark', text: 'Fingerprint or face is checked on the teacher’s own approved phone, and only inside the school. A friend cannot mark it for them, and the fingerprint never reaches our servers.', ms: 8500, visual: (t) => <Biometric t={t} /> },
  { id: 'roles', cap: 'Role-based access', head: 'Each person sees only their part', text: 'The school’s administrator decides who gets an account and what each role can do. A parent sees their own children, a teacher sees their own classes, and the server checks this on every request, not only in the screen.', ms: 7500, visual: (t) => <Roles t={t} /> },
  { id: 'erase', cap: 'Sensitive documents do not linger', head: 'Sensitive documents do not linger', text: 'The owner’s CNIC is used once to verify a school and is erased as soon as the application is decided. Only a one-way fingerprint and the last four digits are kept, to catch duplicate applications.', ms: 8500, visual: (t) => <Erase t={t} /> },
  { id: 'servers', cap: 'Run on our own servers', head: 'Run on servers we own and operate', text: 'Your school’s records are kept on our own infrastructure, in a data center under our control, not spread across anonymous third-party tools.', ms: 7500, visual: (t) => <Servers t={t} /> },
  { id: 'company', cap: `Built and run by ${SPONSOR_NAME}`, head: `Built and run by ${SPONSOR_NAME}`, text: `${SPONSOR_NAME} is a registered company with an office in Karachi, and you can reach a real person: ${COMPANY_PHONE}.`, ms: 7500, visual: (t) => <Company t={t} /> },
];

export const SECURITY_TOTAL_MS = SECURITY_CHAPTERS.reduce((a, c) => a + c.ms, 0);
export const SECURITY_STARTS = SECURITY_CHAPTERS.map((_, i) => SECURITY_CHAPTERS.slice(0, i).reduce((a, c) => a + c.ms, 0));
export function securityChapterAt(time: number) {
  for (let i = 0, start = 0; i < SECURITY_CHAPTERS.length; i++) {
    const c = SECURITY_CHAPTERS[i]!;
    if (time < start + c.ms || i === SECURITY_CHAPTERS.length - 1) return { i, t: time - start };
    start += c.ms;
  }
  return { i: 0, t: 0 };
}
