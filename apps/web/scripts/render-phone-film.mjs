// Records the "Skool EdTech on your phone" film to an MP4 with music.
// It opens /watch/phone-app in a headless browser, steps the film frame by frame, and pipes the frames to ffmpeg.
// Needs: a running copy of the site, playwright-core, a Chromium it can start, and ffmpeg (with libx264 and aac).
// Usage: SITE=http://skooledtech.com:5199 PW=/path/to/playwright-core/index.mjs EXE=/path/to/chrome ffmpeg=... \
//        node scripts/render-phone-film.mjs <out.mp4> <ffmpeg> <music-loop.wav>
import { spawn } from 'node:child_process';

const [, , out = 'Skool-EdTech-Mobile-App.mp4', ffmpeg = 'ffmpeg', music = 'skool-edtech-theme.wav'] = process.argv;
const { SITE = 'http://localhost:5173', PW = 'playwright-core', EXE, FPS = '24', VIDEO = 'phone-app' } = process.env;
const fps = Number(FPS);
const { chromium } = await import(PW);

const browser = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox', '--host-resolver-rules=MAP skooledtech.com 127.0.0.1'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
await page.goto(`${SITE}/watch/${VIDEO}?at=0`, { waitUntil: 'load' });
await page.waitForFunction(() => typeof window.__timeline !== 'undefined', null, { timeout: 30000 });
await page.evaluate(() => document.fonts.ready);
const total = await page.evaluate(() => window.__timeline.reduce((m, s) => Math.max(m, s.start + s.d), 0));
const seconds = total / 1000;
const frames = Math.floor(seconds * fps);
console.log(`film: ${seconds.toFixed(1)} s, ${frames} frames at ${fps} fps`);

const ff = spawn(ffmpeg, [
  '-y', '-loglevel', 'error',
  '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-',
  '-stream_loop', '-1', '-i', music,
  '-t', String(seconds),
  '-af', `afade=t=in:st=0:d=1.5,afade=t=out:st=${(seconds - 3).toFixed(2)}:d=3`,
  '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', String(fps),
  '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out,
], { stdio: ['pipe', 'inherit', 'inherit'] });

const started = Date.now();
for (let f = 0; f < frames; f++) {
  await page.evaluate((ms) => { window.__seek(ms); return new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); }, (f / fps) * 1000);
  const jpg = await page.screenshot({ type: 'jpeg', quality: 92 });
  if (!ff.stdin.write(jpg)) await new Promise((r) => ff.stdin.once('drain', r));
  if (f % 120 === 0) console.log(`frame ${f}/${frames} (${Math.round((Date.now() - started) / 1000)} s)`);
}
ff.stdin.end();
await new Promise((r) => ff.on('close', r));
await browser.close();
console.log(`wrote ${out}`);
