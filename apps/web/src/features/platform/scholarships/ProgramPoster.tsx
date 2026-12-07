import { Download, Link2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Button, Modal } from '@/components/ui';
import { pkr, type Program } from '@/features/sponsorship/sponsorship';

const W = 1080;
const H = 1350;

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = '';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) { lines.push(line); line = w; } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

function draw(c: HTMLCanvasElement, p: Program, link: string) {
  const ctx = c.getContext('2d');
  if (!ctx) return;
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, '#0b1426'); g.addColorStop(0.6, '#16233f'); g.addColorStop(1, '#1f3b4f');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const glow = ctx.createRadialGradient(W * 0.78, H * 0.22, 20, W * 0.78, H * 0.22, 560);
  glow.addColorStop(0, 'rgba(255,107,0,.35)'); glow.addColorStop(1, 'rgba(255,107,0,0)');
  ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(94,234,212,.18)'; ctx.lineWidth = 2;
  for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(0, 940 + i * 46); ctx.lineTo(W, 940 + i * 46 - 60); ctx.stroke(); }
  const font = (size: number, weight = 700) => { ctx.font = `${weight} ${size}px Inter, "Segoe UI", Arial, sans-serif`; };
  ctx.textAlign = 'left'; ctx.fillStyle = '#fdba74'; font(34, 800);
  ctx.fillText('SKOOL EDTECH  ·  SCHOLARSHIPS', 80, 120);
  ctx.fillStyle = '#ffffff'; font(96, 800);
  let y = 280;
  for (const line of wrap(ctx, p.title, W - 160).slice(0, 3)) { ctx.fillText(line, 80, y); y += 108; }
  y += 20;
  const facts: string[] = [];
  if (p.awardAmount) facts.push(`${pkr(p.awardAmount, p.currency)} for every student`);
  if (p.slots) facts.push(`${p.slots} scholarships`);
  facts.push(p.targetLevels?.length ? `Class ${p.targetLevels.join(', ')}` : 'Every class');
  if (p.deadline) facts.push(`Apply by ${new Date(p.deadline).toLocaleDateString('en-GB', { dateStyle: 'long' })}`);
  font(48, 600);
  for (const f of facts) { ctx.fillStyle = '#ff6b00'; ctx.beginPath(); ctx.arc(96, y - 14, 10, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#e2e8f0'; ctx.fillText(f, 130, y); y += 70; }
  if (p.sponsor) { y += 30; ctx.fillStyle = '#94a3b8'; font(34, 600); ctx.fillText('Sponsored by', 80, y); ctx.fillStyle = '#ffffff'; font(52, 800); ctx.fillText(p.sponsor.name, 80, y + 64); }
  ctx.fillStyle = '#ff6b00'; ctx.beginPath(); ctx.roundRect(80, H - 230, W - 160, 130, 26); ctx.fill();
  ctx.fillStyle = '#ffffff'; font(46, 800); ctx.textAlign = 'center';
  ctx.fillText('Schools: apply for your students', W / 2, H - 170);
  font(40, 600); ctx.fillText(`${new URL(link).host}/scholarships`, W / 2, H - 120);
}

/** A ready-made picture of the program for social media and WhatsApp: title, amount, classes, deadline, sponsor and where to apply. */
export function ProgramPoster({ program, onClose }: { program: Program; onClose: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const link = `${window.location.origin}/scholarships/${program.id}`;
  const [copied, setCopied] = useState(false);
  useEffect(() => { if (ref.current) draw(ref.current, program, link); }, [program, link]);
  const download = () => { const a = document.createElement('a'); a.href = ref.current!.toDataURL('image/png'); a.download = `${program.title.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}-poster.png`; a.click(); };
  const copy = async () => { try { await navigator.clipboard.writeText(link); setCopied(true); } catch { /* the link is shown, so it can be copied by hand */ } };
  return (
    <Modal open size="lg" title={`Poster: ${program.title}`} onClose={onClose} footer={<><Button variant="secondary" icon={Link2} onClick={copy}>{copied ? 'Link copied' : 'Copy the apply link'}</Button><Button icon={Download} onClick={download}>Download the picture</Button></>}>
      <div className="grid gap-4 sm:grid-cols-[minmax(0,320px)_1fr]">
        <canvas ref={ref} width={W} height={H} className="w-full rounded-xl shadow ring-1 ring-slate-200" aria-label="Poster preview" />
        <div className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
          <p>Post this picture on Facebook, Instagram or WhatsApp. Anyone who opens the link below can apply for their school.</p>
          <p className="break-all rounded-lg bg-slate-500/10 p-3 font-mono text-xs">{link}</p>
          {!program.isPublic && <p className="rounded-lg bg-amber-500/10 p-3 text-amber-800 dark:text-amber-200">This program is not public yet. Tick “Open to every school” in the program first, or the link will not open.</p>}
        </div>
      </div>
    </Modal>
  );
}
