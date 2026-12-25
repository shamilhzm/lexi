// Turning a recording into a clip, and measuring one. ffmpeg decodes and encodes; the
// cutting and the levels are here, so they are the same on every machine and testable.
import { spawn } from 'node:child_process';

/** 24 kHz keeps speech up to 12 kHz, past everything that tells *s*, *sch* and *ch* apart. */
export const RATE = 24_000;
/** Speech level of a finished clip, as RMS of its voiced frames: about -17 dBFS. */
export const TARGET_RMS = 0.141;
/** No sample may pass this, so the encoder has room and nothing clips. */
export const PEAK = 0.85;
/** Never raise a recording more than this (+24 dB): past it, the room comes up with the voice. */
export const MAX_GAIN = 16;
/** Kept either side of the speech, in seconds. The tail is longer because a German word
 *  can end on a stop: the closure is silent, and the release after it is the last sound. */
export const LEAD = 0.05;
export const TAIL = 0.12;

const FRAME = RATE / 100; // 10 ms
const db = (x: number) => 20 * Math.log10(Math.max(x, 1e-6));

const ffmpeg = (args: string[], input?: Buffer): Promise<Buffer> => new Promise((ok, no) => {
  const p = spawn('ffmpeg', ['-v', 'error', '-threads', '1', ...args], { stdio: [input ? 'pipe' : 'ignore', 'pipe', 'pipe'] });
  const out: Buffer[] = []; const err: Buffer[] = [];
  p.stdout!.on('data', (b: Buffer) => out.push(b)); p.stderr!.on('data', (b: Buffer) => err.push(b));
  p.on('error', no);
  p.on('close', (code) => (code === 0 && !err.length ? ok(Buffer.concat(out)) : no(new Error(`ffmpeg ${args.join(' ')}: ${Buffer.concat(err)}`))));
  if (input) p.stdin!.end(input);
});

export async function decode(file: string): Promise<Float32Array> {
  // A gentle high-pass takes out rumble and a DC offset. The lowest voice starts above it.
  const raw = await ffmpeg(['-i', file, '-af', 'highpass=f=65:p=2', '-ac', '1', '-ar', String(RATE), '-f', 'f32le', '-']);
  return new Float32Array(raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.byteLength));
}

export async function encode(samples: Float32Array, out: string): Promise<void> {
  await ffmpeg(['-y', '-f', 'f32le', '-ar', String(RATE), '-ac', '1', '-i', '-',
    '-map_metadata', '-1', '-fflags', '+bitexact', '-flags:a', '+bitexact', '-id3v2_version', '0',
    '-c:a', 'libmp3lame', '-b:a', '48k', out], Buffer.from(samples.buffer, samples.byteOffset, samples.byteLength));
}

/** A level is over a thousand files, so six are worked on at a time, and the answers come
 *  back in the order they were asked for. */
export async function pool<T, R>(items: T[], work: (item: T) => Promise<R>, atOnce = 6): Promise<R[]> {
  const out: R[] = []; let next = 0;
  await Promise.all(Array.from({ length: atOnce }, async () => { while (next < items.length) { const i = next++; out[i] = await work(items[i]); } }));
  return out;
}

export const levels = (s: Float32Array): number[] => {
  const out: number[] = [];
  for (let i = 0; i + FRAME <= s.length; i += FRAME) {
    let sum = 0;
    for (let j = i; j < i + FRAME; j++) sum += s[j] * s[j];
    out.push(db(Math.sqrt(sum / FRAME)));
  }
  return out;
};
/** The middle pitch of a clip in Hz, 0 where nothing is voiced: how often the wave repeats in
 *  40 ms, asked at 6 kHz. The first strong repeat counts, so an octave below is not taken for it. */
export function pitch(x: Float32Array): number {
  const D = 4; const R = RATE / D; const W = Math.round(0.04 * R); const lo = Math.floor(R / 420); const hi = Math.ceil(R / 60);
  const y = Float64Array.from({ length: Math.floor(x.length / D) }, (_, i) => (x[D * i] + x[D * i + 1] + x[D * i + 2] + x[D * i + 3]) / D);
  const hz: number[] = [];
  for (let c = 0; c + W + hi <= y.length; c += R / 100) {
    let power = 0; for (let i = 0; i < W; i++) power += y[c + i] ** 2;
    if (power / W < 0.0012) continue;
    const r = Array.from({ length: hi - lo + 1 }, (_, k) => { let s = 0; let e = 0; for (let i = 0; i < W; i++) { const v = y[c + i + lo + k]; s += y[c + i] * v; e += v * v; } return s / Math.sqrt(power * e + 1e-12); });
    const top = Math.max(...r); if (top < 0.75) continue;
    const k = r.findIndex((v, i) => i > 0 && i < r.length - 1 && v > 0.9 * top && v >= r[i - 1] && v >= r[i + 1]);
    hz.push(R / (lo + (k < 0 ? r.indexOf(top) : k)));
  }
  return hz.length ? quantile(hz, 0.5) : 0;
}
const quantile = (xs: number[], q: number) => { const s = [...xs].sort((a, b) => a - b); return s[Math.min(s.length - 1, Math.max(0, Math.floor(q * s.length)))] ?? -120; };

export interface Speech {
  /** First and last frame of the word, in 10 ms frames. */
  from: number; to: number;
  /** The loud part of the word and the quiet of the room, in dBFS. */
  loud: number; floor: number;
  /** The longest silence inside the word, in ms. A stop's closure is under 150. */
  gap: number;
}

/** Where the word is. A frame counts as speech when it stands clear of the room and is
 *  within 42 dB of the word's loudest part, so a weak first *h* and a last release are kept.
 *  A lone click far from the word (a key, a mouse) is not speech, and neither are lips
 *  parting just before it: a tick far under the word, then quiet. The burst a word can start
 *  with is louder and has its vowel right behind it. A breath can run straight into the word,
 *  so a weak start is kept for 90 ms, as long as the longest weak *f* or *sch* at A1. */
export function findSpeech(s: Float32Array): Speech {
  const lv = levels(s);
  const loud = quantile(lv, 0.95);
  const floor = Math.min(quantile(lv, 0.08), loud - 6);
  const on = Math.max(floor + 9, loud - 42);
  const runs: { from: number; to: number; peak: number }[] = [];
  lv.forEach((v, i) => {
    if (v < on) return;
    const last = runs.at(-1);
    if (last && i - last.to <= 3) { last.to = i; last.peak = Math.max(last.peak, v); } else runs.push({ from: i, to: i, peak: v });
  });
  const main = runs.reduce((a, r) => (r.to - r.from + r.peak / 4 > a.to - a.from + a.peak / 4 ? r : a), runs[0] ?? { from: 0, to: lv.length - 1, peak: loud });
  const at = runs.indexOf(main); let first = Math.max(at, 0); let last = first;
  const quiet = (i: number) => runs[i + 1].from - runs[i].to;
  const word = (r: { from: number; to: number; peak: number }, away: number) => away <= 14 || (away <= 45 && r.to - r.from >= 5 && r.peak > loud - 26);
  while (last + 1 < runs.length && word(runs[last + 1], quiet(last))) last++;
  while (first > 0 && word(runs[first - 1], quiet(first - 1))) first--;
  while (first < at && runs[first].to - runs[first].from < 4 && runs[first].peak < loud - 26 && quiet(first) >= 6) first++;
  let gap = 0;
  for (let i = first; i < last; i++) gap = Math.max(gap, quiet(i));
  const start = runs[first]?.from ?? main.from; const to = runs[last]?.to ?? main.to;
  const strong = lv.findIndex((v, i) => i >= start && v >= loud - 30);
  return { from: Math.max(start, strong - 9), to, loud, floor, gap: gap * 10 };
}

export interface Clip { samples: Float32Array; speech: Speech; seconds: number; gain: number; rms: number; clipped: number; dropped: number }

/** Cut to the word, fade the edges so nothing clicks, and bring it to one loudness. */
export function cut(s: Float32Array): Clip {
  const speech = findSpeech(s);
  const a = Math.max(0, speech.from * FRAME - Math.round(LEAD * RATE));
  const b = Math.min(s.length, (speech.to + 1) * FRAME + Math.round(TAIL * RATE));
  const x = s.slice(a, b);
  let top = 0; let flat = 0;
  for (const v of s) top = Math.max(top, Math.abs(v));
  for (let i = 2; i < s.length; i++) if (Math.abs(s[i]) > top * 0.995 && s[i] === s[i - 1]) flat++;
  const voiced = levels(x).filter((v) => v > speech.loud - 25);
  const rms = Math.sqrt(voiced.reduce((t, v) => t + 10 ** (v / 10), 0) / Math.max(1, voiced.length));
  let peak = 0;
  for (const v of x) peak = Math.max(peak, Math.abs(v));
  const gain = Math.min(TARGET_RMS / rms, PEAK / peak, MAX_GAIN);
  const fi = Math.round(0.01 * RATE); const fo = Math.round(0.04 * RATE);
  for (let i = 0; i < x.length; i++) x[i] *= gain * Math.min(1, i / fi, (x.length - 1 - i) / fo);
  // Speech thrown away outside the cut, in ms: a second word in the file, or a noise.
  const dropped = levels(s).filter((v, i) => (i < speech.from - 4 || i > speech.to + 4) && v > speech.loud - 18).length * 10;
  return { samples: x, speech, seconds: x.length / RATE, gain, rms: rms * gain, clipped: flat, dropped };
}
