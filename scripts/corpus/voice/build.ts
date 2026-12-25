// Cut the chosen recordings into clips, and write what the app reads.
//
//   node scripts/corpus/voice/build.ts --level=A1            # report: levels, lengths, outliers
//   node scripts/corpus/voice/build.ts --level=A1 --write    # public/data/voice/
//
// Out come `public/data/voice/<level>/<name>.mp3`, one a card; `<level>.json`, who said
// each word and under which licence, which the app reads; and `CREDITS.txt`, the same
// credits for a person to read. Run fetch.ts first and check.ts after. A new level also
// goes into `VOICE_LEVELS` (src/lib/voice.ts), and its test says so.
import { mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { PATHS } from '../config.ts';
import { fileExists, loadCorpus, readJSON, writeText } from '../lib.ts';
import { cut, decode, encode, pool } from './audio.ts';
import { originalPath } from './fetch.ts';
import { VOICE, clipName, creditsText, flag, licenceUrl, opt, wordCards, type VoiceRow } from './lib.ts';
import type { VoiceFile } from '../../../src/lib/voice.ts';

const level = opt('level') ?? 'A1';
const write = flag('write');
const cards = wordCards(loadCorpus(PATHS.vocab), level);
const rows = readJSON<Record<string, VoiceRow>>(VOICE.rows(level));

const names = new Map<string, string>();
for (const c of cards) {
  if (!rows[c.id]) continue;
  const n = clipName(c.term);
  const taken = [...names].find(([, v]) => v === n);
  if (taken) throw new Error(`${c.id} and ${taken[0]} would share ${n}.mp3`);
  names.set(c.id, n);
}
for (const id of Object.keys(rows)) if (!names.has(id)) throw new Error(`${id} has a recording and no card: run pick.ts again`);

const chosen = cards.filter((c) => rows[c.id]);
const missing = chosen.filter((c) => !fileExists(originalPath(rows[c.id])));
if (missing.length) { console.error(`${missing.length} of ${chosen.length} recordings are not in the cache, ${rows[missing[0].id].file} first: run fetch.ts`); process.exit(1); }

const dir = join(VOICE.out, level);
if (write) { rmSync(dir, { recursive: true, force: true }); mkdirSync(dir, { recursive: true }); }
const cuts = await pool(chosen, async (c) => {
  const clip = cut(await decode(originalPath(rows[c.id])));
  if (write) await encode(clip.samples, join(dir, `${names.get(c.id)}.mp3`));
  return clip;
});

interface Measured { term: string; by: string; seconds: number; room: number; gain: number; rms: number; clipped: number; dropped: number; gap: number }
const seen: Measured[] = [];
const out: VoiceFile = { speakers: [], licences: [], clips: {} };
for (const [i, c] of chosen.entries()) {
  const r = rows[c.id]; const clip = cuts[i]; const url = licenceUrl(r.licence);
  if (url === null) throw new Error(`${c.id}: ${r.file} is under ${r.licence}`);
  if (!r.by) throw new Error(`${c.id}: ${r.file} credits nobody`);
  seen.push({ term: c.term, by: r.by, seconds: clip.seconds, room: clip.speech.loud - clip.speech.floor, gain: 20 * Math.log10(clip.gain), rms: 20 * Math.log10(clip.rms), clipped: clip.clipped, dropped: clip.dropped, gap: clip.speech.gap });
  let who = out.speakers.indexOf(r.by); if (who < 0) who = out.speakers.push(r.by) - 1;
  let under = out.licences.findIndex(([n]) => n === r.licence); if (under < 0) under = out.licences.push([r.licence, url]) - 1;
  out.clips[c.id] = [names.get(c.id)!, who, under, r.file];
}

const at = (xs: number[], q: number) => [...xs].sort((a, b) => a - b)[Math.min(xs.length - 1, Math.floor(q * xs.length))];
const line = (k: keyof Measured, f = (n: number) => n.toFixed(2)) => { const v = seen.map((m) => Number(m[k])); return `${String(k).padEnd(8)} least ${f(at(v, 0))} · 5% ${f(at(v, 0.05))} · half ${f(at(v, 0.5))} · 95% ${f(at(v, 0.95))} · most ${f(at(v, 1))}`; };
console.log(`${level}: ${seen.length} clips, ${(seen.reduce((t, m) => t + m.seconds, 0) / 60).toFixed(1)} minutes`);
for (const k of ['seconds', 'room', 'gain', 'rms', 'gap', 'dropped', 'clipped'] as const) console.log(`  ${line(k)}`);
const odd = seen.filter((m) => m.room < 20 || m.dropped > 0 || m.gap > 180 || m.rms < -24 || m.clipped > 20 || m.seconds > 1.9);
console.log(`to look at: ${odd.length}`);
for (const m of odd.slice(0, Number(opt('odd') ?? 60))) console.log(`  ${m.term} (${m.by}): ${m.seconds.toFixed(2)} s, ${m.room.toFixed(0)} dB over the room, gain ${m.gain.toFixed(0)}, level ${m.rms.toFixed(0)}, gap ${m.gap}, dropped ${m.dropped}, flat ${m.clipped}`);

if (write) {
  const clips = Object.entries(out.clips).map(([id, v]) => `${JSON.stringify(id)}:${JSON.stringify(v)}`).join(',\n');
  writeFileSync(join(VOICE.out, `${level}.json`), `{"speakers":${JSON.stringify(out.speakers)},\n"licences":${JSON.stringify(out.licences)},\n"clips":{\n${clips}\n}}\n`);
  const files = readdirSync(VOICE.out).filter((f) => /^[A-C][12]\.json$/.test(f)).sort();
  writeText(join(VOICE.out, 'CREDITS.txt'), creditsText(Object.fromEntries(files.map((f) => [f.slice(0, 2), readJSON<VoiceFile>(join(VOICE.out, f))]))));
  const bytes = readdirSync(dir).reduce((t, f) => t + statSync(join(dir, f)).size, 0);
  console.log(`wrote ${seen.length} clips, ${(bytes / 1e6).toFixed(2)} MB (${(bytes / seen.length / 1000).toFixed(1)} KB each), ${out.speakers.length} speakers, ${out.licences.length} licences`);
} else console.log('report only; --write renders the clips');
