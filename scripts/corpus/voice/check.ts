// Does each clip say its word?
//
//   node scripts/corpus/voice/check.ts --level=A1 [--worst=30]
//
// Nobody can listen to a level at a time, and a clip that says the wrong word is wrong
// German. So the level checks itself. A small acoustic model is trained here, from
// nothing, on the level's own clips and the IPA on their cards: every sound gets three
// states, all start equal, and a few rounds of alignment pull them apart. Then each clip
// is asked which of the level's words it sounds most like. A clip of the right word finds
// its own near the top. A wrong, cut or doubled one does not, and those are the ones to
// open. No outside model is used, so there is no licence to follow and nothing to ship.
//
// Where German Wiktionary gives a word several pronunciations, the clip is also asked which
// of them it sounds like, and one that prefers another than the card's is listed: pick.ts
// paired those by the order of the page, and this is the second opinion. Where the speaker
// recorded the word more than once, their other recordings are asked too, and one that fits
// the card better than the chosen one is listed: the page had them the wrong way round.
//
// Last, whose voice is it? One account can upload more than one, a child's among them, so the
// clips whose pitch is far from their speaker's own are listed too.
//
// It is a sieve, not an ear. It cannot hear an accent or a poor microphone.
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { PATHS } from '../config.ts';
import { loadCorpus, readJSON } from '../lib.ts';
import { RATE, cut, decode, pitch, pool } from './audio.ts';
import { originalPath } from './fetch.ts';
import { VOICE, opt, type VoiceRow } from './lib.ts';

// ---- the sounds of a card's IPA ----------------------------------------------------
/** One symbol a sound. Affricates and diphthongs are two, which is how they are heard. */
const PHONES: [RegExp, string][] = [
  [/t͡ʃ|tʃ/uy, 't ʃ'], [/t͡s|ts/uy, 't s'], [/p͡f|pf/uy, 'p f'], [/d͡ʒ|dʒ/uy, 'd ʒ'],
  [/a[ɪi]̯?/uy, 'a ɪ'], [/a[ʊu]̯?/uy, 'a ʊ'], [/ɔ[ɪʏi]̯?/uy, 'ɔ ɪ'],
  [/[ɐʁ]̯/uy, 'ɐ'], [/ɐ/uy, 'ɐ'], [/[ʁrʀɹɾ]/uy, 'ʁ'],
  [/[ãɑ]̃?ː?/uy, 'aː'], [/ɔ̃ː?|õː?/uy, 'oː'], [/ɛ̃ː?/uy, 'ɛ'],
  [/([aeiouyøɛ])ː/uy, '$1ː'], [/i̯|ɪ̯/uy, 'j'], [/[iouyeø]/uy, '$&ː'], [/æ/uy, 'ɛ'], [/ʌ/uy, 'a'], [/w/uy, 'v'], [/χ/uy, 'x'],
  [/[aɛɪɔʊʏœəbdfɡgjklmnŋpstvzʃʒçxhθ]/uy, '$&'],
];
export function phones(ipa: string): string[] {
  const s = ipa.normalize('NFC').replace(/[ˈˌ.‿|/[\]()\s‑-]/gu, '').replace(/ʔ/gu, '');
  const out: string[] = [];
  for (let i = 0; i < s.length;) {
    let hit = false;
    for (const [re, to] of PHONES) {
      re.lastIndex = i;
      const m = re.exec(s);
      if (!m) continue;
      out.push(...to.replace('$&', m[0]).replace('$1', m[1] ?? '').replace('g', 'ɡ').split(' '));
      i += m[0].length; hit = true; break;
    }
    if (!hit) i++;
  }
  return out.filter((p, i) => p !== out[i - 1] || /ː/.test(p));
}

// ---- what a clip sounds like: 13 cepstra and how they move, every 10 ms --------------
const N = 512; const HOP = RATE / 100; const MEL = 26; const CEP = 13; const DIM = CEP * 2;
const HANN = Float64Array.from({ length: N }, (_, i) => 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / (N - 1)));
const mel = (f: number) => 1127 * Math.log(1 + f / 700);
const BANK = (() => {
  const top = mel(9000); const low = mel(100);
  const edge = Array.from({ length: MEL + 2 }, (_, i) => 700 * (Math.exp((low + ((top - low) * i) / (MEL + 1)) / 1127) - 1) * (N / RATE));
  return Array.from({ length: MEL }, (_, m) => Float64Array.from({ length: N / 2 }, (_, k) =>
    Math.max(0, Math.min((k - edge[m]) / (edge[m + 1] - edge[m]), (edge[m + 2] - k) / (edge[m + 2] - edge[m + 1])))));
})();
function power(re: Float64Array): Float64Array {
  const im = new Float64Array(N);
  for (let i = 1, j = 0; i < N; i++) { let bit = N >> 1; for (; j & bit; bit >>= 1) j ^= bit; j ^= bit; if (i < j) { const t = re[i]; re[i] = re[j]; re[j] = t; } }
  for (let len = 2; len <= N; len <<= 1) {
    const ang = (-2 * Math.PI) / len;
    for (let k = 0; k < len / 2; k++) {
      const c = Math.cos(ang * k); const s = Math.sin(ang * k);
      for (let i = k; i < N; i += len) {
        const j = i + len / 2; const xr = re[j] * c - im[j] * s; const xi = re[j] * s + im[j] * c;
        re[j] = re[i] - xr; im[j] = im[i] - xi; re[i] += xr; im[i] += xi;
      }
    }
  }
  return Float64Array.from({ length: N / 2 }, (_, k) => re[k] * re[k] + im[k] * im[k]);
}
export function features(x: Float32Array): Float64Array[] {
  const base: Float64Array[] = [];
  for (let at = 0; at + N <= x.length; at += HOP) {
    const p = power(Float64Array.from({ length: N }, (_, i) => (x[at + i] - 0.95 * (x[at + i - 1] ?? 0)) * HANN[i]));
    const e = BANK.map((w) => { let t = 1e-9; for (let k = 0; k < w.length; k++) t += w[k] * p[k]; return Math.log(t); });
    base.push(Float64Array.from({ length: CEP }, (_, c) => e.reduce((t, v, m) => t + v * Math.cos((Math.PI * c * (m + 0.5)) / MEL), 0) / (c ? 3 : 8)));
  }
  // Take the microphone out: every clip is measured from its own average.
  const mean = new Float64Array(CEP);
  for (const f of base) for (let c = 0; c < CEP; c++) mean[c] += f[c] / base.length;
  return base.map((f, i) => {
    const a = base[Math.max(0, i - 2)]; const b = base[Math.min(base.length - 1, i + 2)];
    return Float64Array.from({ length: DIM }, (_, d) => (d < CEP ? f[d] - mean[d] : (b[d - CEP] - a[d - CEP]) / 2));
  });
}

// ---- the model: a mean and a spread for each third of each sound -----------------------
interface State { mean: Float64Array; vari: Float64Array; k: number }
const states = (ph: string[]) => ['sil:1', ...ph.flatMap((p) => [`${p}:0`, `${p}:1`, `${p}:2`]), 'sil:1'];
const cost = (s: State, f: Float64Array) => { let t = s.k; for (let d = 0; d < DIM; d++) { const z = f[d] - s.mean[d]; t += (z * z) / s.vari[d]; } return t; };

/** The cheapest walk through the states, left to right; a state may be skipped. */
function align(seq: Float64Array[], score: Float64Array, S: number, path?: Int32Array): number {
  const T = seq.length; const best = new Float64Array(S).fill(Infinity); const from = path ? new Int8Array(T * S) : null;
  best[0] = score[0]; if (S > 1) best[1] = score[1];
  for (let t = 1; t < T; t++) for (let s = S - 1; s >= 0; s--) {
    let b = best[s]; let w = 0;
    if (s > 0 && best[s - 1] < b) { b = best[s - 1]; w = 1; }
    if (s > 1 && best[s - 2] + 6 < b) { b = best[s - 2] + 6; w = 2; }
    best[s] = b + score[t * S + s]; if (from) from[t * S + s] = w;
  }
  const end = S > 1 && best[S - 2] < best[S - 1] ? S - 2 : S - 1;
  if (path && from) for (let t = T - 1, s = end; t >= 0; t--) { path[t] = s; s -= t ? from[t * S + s] : 0; }
  return best[end] / T;
}

/** The same walk when only its cost is wanted, over costs that are never below nothing: it
 *  gives up once no way through can stay under `limit`, so a word unlike the clip is cheap. */
function walk(table: Float64Array, width: number, st: number[], T: number, limit: number): number {
  const S = st.length; const best = new Float64Array(S).fill(Infinity);
  best[0] = table[st[0]]; if (S > 1) best[1] = table[st[1]];
  for (let t = 1; t < T; t++) {
    let least = Infinity;
    for (let s = S - 1; s >= 0; s--) {
      let b = best[s];
      if (s > 0 && best[s - 1] < b) b = best[s - 1];
      if (s > 1 && best[s - 2] + 6 < b) b = best[s - 2] + 6;
      best[s] = b + table[t * width + st[s]];
      if (best[s] < least) least = best[s];
    }
    if (least > limit) return Infinity;
  }
  return Math.min(best[S - 1], best[S - 2] ?? Infinity);
}

interface Item {
  id: string; term: string; ph: string[]; f: Float64Array[]; others?: { ipa: string; ph: string[] }[];
  /** The speaker's recordings of the word, straight from the originals: the chosen one first. */
  takes?: { file: string; f: Float64Array[] }[];
}
function train(items: Item[], rounds = 12): Map<string, State> {
  let model = new Map<string, State>();
  for (let r = 0; r <= rounds; r++) {
    const acc = new Map<string, { n: number; s: Float64Array; q: Float64Array }>();
    for (const it of items) {
      const st = states(it.ph); const S = st.length; const path = new Int32Array(it.f.length);
      if (r === 0) for (let t = 0; t < path.length; t++) path[t] = Math.min(S - 1, Math.floor((t * S) / path.length));
      else { const sc = new Float64Array(path.length * S); it.f.forEach((f, t) => st.forEach((k, s) => { sc[t * S + s] = cost(model.get(k)!, f); })); align(it.f, sc, S, path); }
      it.f.forEach((f, t) => {
        const k = st[path[t]]; let a = acc.get(k);
        if (!a) acc.set(k, a = { n: 0, s: new Float64Array(DIM), q: new Float64Array(DIM) });
        a.n++; for (let d = 0; d < DIM; d++) { a.s[d] += f[d]; a.q[d] += f[d] * f[d]; }
      });
    }
    const all = { n: 0, s: new Float64Array(DIM), q: new Float64Array(DIM) };
    for (const a of acc.values()) { all.n += a.n; for (let d = 0; d < DIM; d++) { all.s[d] += a.s[d]; all.q[d] += a.q[d]; } }
    const wide = Float64Array.from({ length: DIM }, (_, d) => all.q[d] / all.n - (all.s[d] / all.n) ** 2);
    model = new Map([...new Set(items.flatMap((i) => states(i.ph)))].map((k) => {
      const a = acc.get(k); const n = a?.n ?? 0;
      // A sound heard a few times leans on the average of all of them.
      const mean = Float64Array.from({ length: DIM }, (_, d) => ((a?.s[d] ?? 0) + 5 * (all.s[d] / all.n)) / (n + 5));
      const vari = Float64Array.from({ length: DIM }, (_, d) => Math.max(0.05 * wide[d], ((a ? a.q[d] - 2 * mean[d] * a.s[d] + n * mean[d] ** 2 : 0) + 20 * wide[d]) / (n + 20)));
      return [k, { mean, vari, k: vari.reduce((t, v) => t + Math.log(v), 0) }];
    }));
  }
  return model;
}

export interface Heard {
  id: string; term: string; place: number; own: number; best: number; like: string; others: { ipa: string; by: number }[];
  /** How much better the card's pronunciation fits each take than the nearest other one. */
  takes: { file: string; by: number }[];
}
/** For each clip, how many of the level's words it sounds more like than its own. */
export function listen(items: Item[], against: { term: string; ph: string[] }[]): Heard[] {
  const model = train(items); const keys = [...model.keys()]; const at = new Map(keys.map((k, i) => [k, i])); const M = keys.map((k) => model.get(k)!);
  const seqs = [...new Map(against.map((a) => [a.ph.join(' '), a])).values()].map((a) => ({ term: a.term, key: a.ph.join(' '), st: states(a.ph).map((k) => at.get(k) ?? -1) })).filter((s) => !s.st.includes(-1));
  const hear = (seq: Float64Array[]) => {
    const T = seq.length; const W = M.length; const table = new Float64Array(T * W); let floor = 0;
    // Every frame is counted from its best-fitting state, which leaves the differences as they are.
    seq.forEach((f, t) => {
      let least = Infinity;
      for (let k = 0; k < W; k++) { const c = cost(M[k], f); table[t * W + k] = c; if (c < least) least = c; }
      for (let k = 0; k < W; k++) table[t * W + k] -= least;
      floor += least;
    });
    return (st: number[], limit = Infinity) => (walk(table, W, st, T, limit * T - floor) + floor) / T;
  };
  return items.map((it) => {
    const scoreOf = hear(it.f); const mine = states(it.ph).map((k) => at.get(k)!);
    const own = scoreOf(mine); const key = it.ph.join(' ');
    let place = 1; let best = own; let like = it.term;
    for (const s of seqs) { if (s.key === key || Math.abs(s.st.length - 2 - it.ph.length * 3) > 18) continue; const c = scoreOf(s.st, own); if (c < own) place++; if (c < best) { best = c; like = s.term; } }
    // How much better the card's own pronunciation fits than each other one (below nothing: worse).
    const else_ = (it.others ?? []).filter((o) => o.ph.join(' ') !== key).map((o) => ({ ipa: o.ipa, st: states(o.ph).map((k) => at.get(k) ?? -1) })).filter((o) => !o.st.includes(-1));
    const others = else_.map((o) => ({ ipa: o.ipa, by: scoreOf(o.st) - own }));
    const takes = else_.length ? (it.takes ?? []).map((t) => { const s = hear(t.f); return { file: t.file, by: Math.min(...else_.map((o) => s(o.st))) - s(mine) }; }) : [];
    return { id: it.id, term: it.term, place, own, best, like, others, takes };
  });
}

/** The clips pitched far from their speaker's middle one. A question or an exclamation can be
 *  as high as a child, so these are to be looked at, not thrown out. */
export function otherVoices<T extends { by: string; hz: number }>(clips: T[]): (T & { usual: number })[] {
  const usual = new Map([...new Set(clips.map((c) => c.by))].map((by) => { const hz = clips.filter((c) => c.by === by && c.hz).map((c) => c.hz).sort((a, b) => a - b); return [by, hz[hz.length >> 1] ?? 0] as const; }));
  return clips.map((c) => ({ ...c, usual: usual.get(c.by)! })).filter((c) => c.hz && (c.hz > 1.8 * c.usual || c.hz < 0.6 * c.usual)).sort((a, b) => b.hz / b.usual - a.hz / a.usual);
}

if (process.argv[1] === import.meta.filename) {
  const level = opt('level') ?? 'A1'; const worst = Number(opt('worst') ?? 30); const dir = opt('dir') ?? join(VOICE.out, level);
  const cards = new Map(loadCorpus(PATHS.vocab).map((c) => [c.id, c]));
  const { clips } = readJSON<{ clips: Record<string, [string, ...unknown[]]> }>(join(VOICE.out, `${level}.json`));
  const rows = readJSON<Record<string, VoiceRow>>(VOICE.rows(level));
  const t0 = Date.now();
  const items = (await pool(Object.entries(clips), async ([id, [name]]) => {
    const c = cards.get(id); const file = join(dir, `${name}.mp3`);
    if (!c?.ipa || !existsSync(file)) return [];
    const r = rows[id]; const takes: Item['takes'] = [];
    for (const t of r?.rivals ? [r, ...r.rivals] : []) if (existsSync(originalPath(t))) takes.push({ file: t.file, f: features(cut(await decode(originalPath(t))).samples) });
    const x = await decode(file);
    return [{ id, term: c.term, by: r?.by ?? '', hz: pitch(x), ph: phones(c.ipa), f: features(x), others: r?.others?.map((ipa) => ({ ipa, ph: phones(ipa) })), takes }];
  })).flat();
  const heard = listen(items, items).sort((a, b) => b.place - a.place || (b.own - b.best) - (a.own - a.best));
  const within = (n: number) => heard.filter((h) => h.place <= n).length;
  console.log(`${items.length} clips against ${new Set(items.map((i) => i.ph.join(' '))).size} pronunciations, ${((Date.now() - t0) / 1000).toFixed(0)} s`);
  console.log(`own word first: ${within(1)} · in the first 3: ${within(3)} · first 10: ${within(10)} · first 50: ${within(50)} · lower: ${items.length - within(50)}`);
  for (const h of heard.slice(0, worst)) console.log(`  ${String(h.place).padStart(4)}  ${h.term}  (sounds more like ${h.like}, by ${(h.own - h.best).toFixed(1)})`);
  const both = heard.filter((h) => h.others.length);
  const doubt = both.filter((h) => h.others.some((o) => o.by < 0)).sort((a, b) => Math.min(...a.others.map((o) => o.by)) - Math.min(...b.others.map((o) => o.by)));
  console.log(`\nwords with several pronunciations: ${both.length}; the clip prefers another than the card's: ${doubt.length}`);
  const signed = (n: number) => `${n >= 0 ? '+' : ''}${n.toFixed(2)}`;
  for (const h of doubt) console.log(`  ${h.term} [${cards.get(h.id)!.ipa}] (${rows[h.id].file})  ${h.others.map((o) => `${o.ipa} ${signed(o.by)}`).join(', ')}`);
  const several = heard.filter((h) => h.takes.length > 1);
  const swap = several.filter((h) => h.takes.slice(1).some((t) => t.by > h.takes[0].by));
  console.log(`\nwords this speaker recorded more than once: ${several.length}; another recording fits the card better: ${swap.length}`);
  for (const h of swap) console.log(`  ${h.term} [${cards.get(h.id)!.ipa}], not ${rows[h.id].others!.join(', ')}:  ${h.takes.map((t) => `${t.file} ${signed(t.by)}`).join(' · ')}`);
  const strange = otherVoices(items);
  console.log(`\npitched far from their speaker's other clips: ${strange.length}`);
  for (const s of strange) console.log(`  ${s.term} (${rows[s.id].file}, ${s.by})  ${s.hz.toFixed(0)} Hz, usually ${s.usual.toFixed(0)}`);
}
