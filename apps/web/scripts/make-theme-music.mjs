// Writes the soft, upbeat background loop for the "Skool EdTech on your phone" section and film.
// The tune is synthesised here (chords, a bass, a plucked arpeggio and a light beat), so there is nothing to license.
// Usage: node scripts/make-theme-music.mjs <out.mp3> [path-to-ffmpeg] [out.wav]
import { spawnSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const [, , outMp3 = 'skool-edtech-theme.mp3', ffmpeg = 'ffmpeg', outWav = outMp3.replace(/\.mp3$/, '.wav')] = process.argv;
const SR = 44100, BPM = 120, BEAT = 60 / BPM, BAR = BEAT * 4;
const hz = (m) => 440 * 2 ** ((m - 69) / 12);

const CHORDS = {
  C: { root: 48, tones: [60, 64, 67, 71] },
  G: { root: 43, tones: [59, 62, 67, 74] },
  Am: { root: 45, tones: [57, 60, 64, 67] },
  F: { root: 41, tones: [57, 60, 65, 72] },
};
const PROG = ['C', 'G', 'Am', 'F', 'C', 'G', 'F', 'G'];
const LOOP = PROG.length * BAR; // seconds
const REPS = 3; // rendered three times; the middle one is kept so tails wrap around and it loops cleanly
const N = Math.round(LOOP * REPS * SR);
const L = new Float32Array(N), R = new Float32Array(N);
const duck = new Float32Array(N).fill(1);

let seed = 12345;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296) * 2 - 1;
const add = (i, v, pan = 0) => { if (i >= 0 && i < N) { L[i] += v * (1 - Math.max(0, pan)); R[i] += v * (1 + Math.min(0, pan)); } };

for (let rep = 0; rep < REPS; rep++) {
  PROG.forEach((name, bar) => {
    const ch = CHORDS[name];
    const t0 = (rep * PROG.length + bar) * BAR;
    // pad: a gentle chord held across the bar
    for (const m of ch.tones) for (const det of [0.9985, 1.0015]) {
      const f = hz(m) * det, len = BAR + 0.5;
      for (let i = 0, n = Math.round(len * SR); i < n; i++) {
        const t = i / SR, env = Math.min(1, t / 0.4) * Math.min(1, (len - t) / 0.5);
        const ph = 2 * Math.PI * f * t;
        add(Math.round(t0 * SR) + i, (Math.sin(ph) + 0.35 * Math.sin(2 * ph) + 0.12 * Math.sin(3 * ph)) * env * 0.022, 0);
      }
    }
    // bass on beats 1 and 3
    for (const b of [0, 2.5]) {
      const f = hz(ch.root), len = 0.85, s0 = Math.round((t0 + b * BEAT) * SR);
      for (let i = 0, n = Math.round(len * SR); i < n; i++) {
        const t = i / SR, env = Math.min(1, t / 0.01) * Math.exp(-t * 2.2);
        add(s0 + i, (Math.sin(2 * Math.PI * f * t) + 0.25 * Math.sin(4 * Math.PI * f * t)) * env * 0.2);
      }
    }
    // arpeggio: eighth notes, plucked
    const order = [0, 1, 2, 3, 2, 1, 2, 1];
    for (let e = 0; e < 8; e++) {
      const m = ch.tones[order[e]] + 12, f = hz(m), len = 0.55, s0 = Math.round((t0 + e * BEAT / 2) * SR);
      const pan = e % 2 ? 0.28 : -0.28;
      for (let i = 0, n = Math.round(len * SR); i < n; i++) {
        const t = i / SR, env = Math.min(1, t / 0.004) * Math.exp(-t * 7);
        const ph = 2 * Math.PI * f * t;
        add(s0 + i, (Math.sin(ph) + 0.3 * Math.sin(2 * ph) + 0.1 * Math.sin(3 * ph)) * env * 0.05, pan);
      }
    }
    // beat: soft kick on 1 and 3, clap on 2 and 4, hats on every eighth
    for (const b of [0, 2]) {
      const s0 = Math.round((t0 + b * BEAT) * SR);
      for (let i = 0, n = Math.round(0.32 * SR); i < n; i++) {
        const t = i / SR, f = 48 + 95 * Math.exp(-t * 30), env = Math.exp(-t * 9);
        add(s0 + i, Math.sin(2 * Math.PI * f * t) * env * 0.3);
        if (s0 + i < N) duck[s0 + i] = Math.min(duck[s0 + i], 1 - 0.4 * Math.exp(-t * 6));
      }
    }
    for (const b of [1, 3]) {
      const s0 = Math.round((t0 + b * BEAT) * SR);
      let lp = 0;
      for (let i = 0, n = Math.round(0.18 * SR); i < n; i++) { const t = i / SR; lp += (rnd() - lp) * 0.35; add(s0 + i, lp * Math.exp(-t * 24) * 0.07, 0.1); }
    }
    for (let e = 0; e < 8; e++) {
      const s0 = Math.round((t0 + e * BEAT / 2) * SR);
      let prev = 0;
      for (let i = 0, n = Math.round(0.05 * SR); i < n; i++) { const t = i / SR, x = rnd(); add(s0 + i, (x - prev) * Math.exp(-t * 70) * 0.03, e % 2 ? 0.35 : -0.15); prev = x; }
    }
  });
}

// keep the middle repetition, tame peaks, normalise
const a = Math.round(LOOP * SR), len = a;
const out = new Int16Array(len * 2);
let peak = 0;
const mixL = new Float32Array(len), mixR = new Float32Array(len);
for (let i = 0; i < len; i++) {
  const j = a + i;
  mixL[i] = Math.tanh(L[j] * 1.6) ; mixR[i] = Math.tanh(R[j] * 1.6);
  peak = Math.max(peak, Math.abs(mixL[i]), Math.abs(mixR[i]));
}
const g = 0.89 / peak;
for (let i = 0; i < len; i++) { out[2 * i] = Math.round(mixL[i] * g * 32767); out[2 * i + 1] = Math.round(mixR[i] * g * 32767); }

const header = Buffer.alloc(44);
header.write('RIFF', 0); header.writeUInt32LE(36 + out.byteLength, 4); header.write('WAVEfmt ', 8);
header.writeUInt32LE(16, 16); header.writeUInt16LE(1, 20); header.writeUInt16LE(2, 22); header.writeUInt32LE(SR, 24);
header.writeUInt32LE(SR * 4, 28); header.writeUInt16LE(4, 32); header.writeUInt16LE(16, 34); header.write('data', 36); header.writeUInt32LE(out.byteLength, 40);
writeFileSync(outWav, Buffer.concat([header, Buffer.from(out.buffer)]));
console.log(`loop: ${LOOP.toFixed(1)} s, peak before normalise ${peak.toFixed(2)}`);
const r = spawnSync(ffmpeg, ['-y', '-loglevel', 'error', '-i', outWav, '-codec:a', 'libmp3lame', '-b:a', '128k', outMp3]);
console.log(r.status === 0 ? `wrote ${outMp3}` : `ffmpeg failed: ${r.stderr?.toString() ?? r.error}`);
