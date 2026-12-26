// Can the two words of each Lautpaar be told apart by their clips?
//
//   npm run corpus:voice:pairs
//
// The ear trainer (`src/data/lautpaare.ts`) asks which of two words was said, so a clip that
// sounds like the other word marks a right answer wrong. This trains the model of `check.ts`
// on every level's clips and asks each clip of a pair which of the pair's two pronunciations
// it fits better. Above nothing is its own; below nothing is the other word's. How long the
// voice lasts is printed beside it, because the model hears length poorly. Like `check`, it
// is a sieve and not an ear.
import { join } from 'node:path';
import { PATHS } from '../config.ts';
import { loadCorpus, readJSON } from '../lib.ts';
import { LAUTE } from '../../../src/data/lautpaare.ts';
import { VOICE_LEVELS, type VoiceFile } from '../../../src/lib/voice.ts';
import { decode, levels, pool } from './audio.ts';
import { features, listen, phones } from './check.ts';
import { VOICE } from './lib.ts';

const cards = new Map(loadCorpus(PATHS.vocab).map((c) => [c.id, c]));
const other = new Map<string, string[]>();
for (const [a, b] of LAUTE.flatMap((l) => l.pairs)) {
  other.set(a, [...(other.get(a) ?? []), b]);
  other.set(b, [...(other.get(b) ?? []), a]);
}
const clips = VOICE_LEVELS.flatMap((level) => Object.entries(readJSON<VoiceFile>(join(VOICE.out, `${level}.json`)).clips)
  .map(([id, [name]]) => ({ id, file: join(VOICE.out, level, `${name}.mp3`) })));
const voiced = new Map<string, number>();
const items = (await pool(clips, async ({ id, file }) => {
  const c = cards.get(id);
  if (!c?.ipa) return [];
  const x = await decode(file);
  if (other.has(id)) {
    const db = levels(x); const top = Math.max(...db);
    voiced.set(id, db.filter((v) => v > top - 12).length * 10);
  }
  return [{ id, term: c.term, ph: phones(c.ipa), f: features(x),
    others: (other.get(id) ?? []).map((o) => ({ ipa: o, ph: phones(cards.get(o)!.ipa!) })) }];
})).flat();
// Only the pairs' own clips are scored; the model still learns from all of them.
const heard = new Map(listen(items, []).map((h) => [h.id, h]));
/** Closer than this and the model has no opinion worth a learner's answer. */
const CLEAR = 0.1;
let wrong = 0;
for (const l of LAUTE) {
  console.log(`\n${l.en}`);
  for (const [a, b] of l.pairs) {
    const by = (x: string, y: string) => heard.get(x)?.others.find((o) => o.ipa === y)?.by ?? NaN;
    const [ab, ba] = [by(a, b), by(b, a)];
    const clear = ab > CLEAR && ba > CLEAR;
    if (!clear) wrong++;
    const show = (id: string, n: number) => `${cards.get(id)!.term} [${cards.get(id)!.ipa}] ${n >= 0 ? '+' : ''}${n.toFixed(2)}, ${voiced.get(id)} ms`;
    console.log(`  ${clear ? ' ' : '?'} ${show(a, ab)}  ·  ${show(b, ba)}`);
  }
}
console.log(`\n${LAUTE.reduce((n, l) => n + l.pairs.length, 0)} pairs; the model doubts ${wrong}`);
