// Find cards whose transcription is of a different word.
//
// `die Selbstfürsorge` shipped from the first corpus commit with /ˈp͡fleːɡəˌʔaphɛŋɪçkaɪ̯t/,
// which is *Pflegeabhängigkeit*. Every other IPA check asks whether the value is a
// transcription; `ipa-shared.test.ts` asks whether another *card* has the same one. This
// asks whether it transcribes *this* card's word.
//
// It reduces the headword's spelling and the IPA to one coarse consonant skeleton (p/b → P,
// t/d → T, sch/ch/ʃ/ç/s/z → S, vowels dropped, doubles collapsed) and measures how far
// apart the two are. The right word lands within a letter or two, however odd its spelling.
//
// What it cannot see: a wrong vowel or stress (*der Stakeholder* had the first), a borrowed
// IPA with nearly the same consonants (*silbern* with *Silber*'s, which `ipa-shared.test.ts`
// catches), and a word so short that no three edits fit.
//
// A hit is not a verdict. A loan (*das Budget*) or an abbreviation (*z. B.*) is as far from
// its spelling as a wrong word is, so each hit is read against de.wiktionary. A right one is
// ruled in ipa-mismatch.tsv, by id *and* transcription, so a later change to either is read
// again; a wrong one is repaired through fix-authored.ts. `corpus:validate` refuses a hit
// nobody has ruled, and a ruling that no longer matches a hit.
//
//   npm run corpus:ipa-mismatch [-- --min 0.5 --edits 3]    # every hit, ruled or not
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { PATHS } from './config.ts';
import { loadCorpus, lookupLemma } from './lib.ts';
import type { Word } from '../../src/types.ts';

/** A short word is one odd letter from 0.5 (*Detail* /deˈtaɪ̯/ is TL vs T), so a hit also
 *  needs three edits: a wrong word is wrong in more than one place. */
const MIN = 0.5;
const MIN_EDITS = 3;

const VOWEL = /[aeiouyäöü]/;

/** Spelling → consonant classes. Order matters: longest graphemes first. */
export function orthSkeleton(word: string): string {
  const s = word.toLowerCase().replace(/[^a-zäöüß]/g, '');
  let out = '';
  for (let i = 0; i < s.length; ) {
    const rest = s.slice(i);
    const prev = s[i - 1] ?? '';
    const m = (g: string) => rest.startsWith(g);
    if (m('tsch')) { out += 'TS'; i += 4; continue; }
    if (m('sch')) { out += 'S'; i += 3; continue; }
    if (m('chs')) { out += 'KS'; i += 3; continue; }
    if (m('ch')) { out += 'S'; i += 2; continue; }
    if (m('ck')) { out += 'K'; i += 2; continue; }
    if (m('ph')) { out += 'F'; i += 2; continue; }
    if (m('th')) { out += 'T'; i += 2; continue; }
    if (m('dt')) { out += 'T'; i += 2; continue; }
    if (m('tz')) { out += 'TS'; i += 2; continue; }
    if (m('pf')) { out += 'PF'; i += 2; continue; }
    if (m('qu')) { out += 'KF'; i += 2; continue; }
    // ng is /ŋ/ in *lang* and /nɡ/ across a seam in *ungleich*; both sides write NK.
    if (m('ng')) { out += 'NK'; i += 2; continue; }
    // -ig at a word end or before a consonant is /ɪç/: wichtig, Ewigkeit.
    if (m('ig') && (i + 2 === s.length || !VOWEL.test(s[i + 2]))) { out += 'S'; i += 2; continue; }
    const c = s[i];
    i++;
    if (VOWEL.test(c)) continue;
    // A Dehnungs-h (gehen, Wohnung) is silent; a word-initial or post-consonant
    // h (Haus, Abhängigkeit, Stakeholder) is not.
    if (c === 'h') { if (!prev || !VOWEL.test(prev)) out += 'H'; continue; }
    out += ({
      b: 'P', p: 'P', d: 'T', t: 'T', g: 'K', k: 'K', c: 'K',
      f: 'F', v: 'F', w: 'F', s: 'S', ß: 'S', z: 'TS', x: 'KS',
      m: 'M', n: 'N', l: 'L', r: 'R', j: 'J',
    } as Record<string, string>)[c] ?? '';
  }
  return out.replace(/(.)\1+/g, '$1');
}

/** IPA → the same consonant classes. */
export function ipaSkeleton(ipa: string): string {
  let out = '';
  // Not NFD: it splits ç into c + a cedilla, and every ich-Laut vanishes.
  const s = ipa.replace(/d͡?ʒ/g, 'j');
  for (const c of s) {
    out += ({
      p: 'P', b: 'P', t: 'T', d: 'T', k: 'K', ɡ: 'K', g: 'K',
      f: 'F', v: 'F', w: 'F', ʋ: 'F',
      s: 'S', z: 'S', ʃ: 'S', ʒ: 'S',
      ç: 'S', x: 'S', χ: 'S',
      m: 'M', n: 'N', ŋ: 'NK', ɲ: 'N', l: 'L', ɫ: 'L',
      ʁ: 'R', r: 'R', ɐ: 'R', ɾ: 'R', ɹ: 'R', ʀ: 'R',
      h: 'H', j: 'J', θ: 'T', ð: 'T',
    } as Record<string, string>)[c] ?? '';
  }
  return out.replace(/(.)\1+/g, '$1');
}

export function lev(a: string, b: string): number {
  const d = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    let prev = d[0];
    d[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = d[j];
      d[j] = Math.min(d[j] + 1, d[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = tmp;
    }
  }
  return d[b.length];
}
export const distance = (a: string, b: string) =>
  Math.max(a.length, b.length) ? lev(a, b) / Math.max(a.length, b.length) : 0;

export interface IpaMismatch { w: Word; own: number; edits: number; ipaSk: string; orthSk: string }

const lemmaOf = (w: Word) => lookupLemma(w.term).replace(/\s+/g, '');

/** Every word card whose IPA is far from its own spelling, furthest first. */
export function ipaMismatches(cards: Word[], min = MIN, minEdits = MIN_EDITS): IpaMismatch[] {
  const hits: IpaMismatch[] = [];
  for (const w of cards) {
    if (w.kind !== 'word' || !w.ipa?.trim()) continue;
    const ipaSk = ipaSkeleton(w.ipa);
    const orthSk = orthSkeleton(lemmaOf(w));
    const own = distance(ipaSk, orthSk);
    const edits = lev(ipaSk, orthSk);
    if (own >= min && edits >= minEdits) hits.push({ w, own, edits, ipaSk, orthSk });
  }
  return hits.sort((a, b) => b.own - a.own || b.edits - a.edits);
}

export interface IpaRuling { id: string; ipa: string; reason: string }

/** ipa-mismatch.tsv: the hits read by hand and found right. */
export function loadIpaRulings(): IpaRuling[] {
  const path = join(PATHS.corpusDir, 'ipa-mismatch.tsv');
  if (!existsSync(path)) return [];
  return readFileSync(path, 'utf8').split('\n').filter((l) => l && !l.startsWith('#'))
    .map((l) => l.split('\t')).map(([id, ipa, reason]) => ({ id, ipa, reason }));
}

/** The hits nobody has ruled, and the rulings that no longer describe a hit. */
export function checkIpaRulings(cards: Word[], rulings: IpaRuling[]) {
  const key = (id: string, ipa: string) => `${id}\t${ipa}`;
  const hits = ipaMismatches(cards);
  const ruled = new Set(rulings.map((r) => key(r.id, r.ipa)));
  const live = new Set(hits.map((h) => key(h.w.id, h.w.ipa!)));
  return {
    unruled: hits.filter((h) => !ruled.has(key(h.w.id, h.w.ipa!))),
    stale: rulings.filter((r) => !live.has(key(r.id, r.ipa))),
  };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) main();

function main() {
  const arg = (n: string, fallback: number): number => {
    const i = process.argv.indexOf(n);
    return i >= 0 ? Number(process.argv[i + 1]) : fallback;
  };
  const min = arg('--min', MIN), minEdits = arg('--edits', MIN_EDITS);
  const words = loadCorpus(PATHS.vocab).filter((w) => w.kind === 'word' && w.ipa?.trim());
  const skeletons = words.map((w) => ({ term: w.term, lemma: lemmaOf(w), sk: orthSkeleton(lemmaOf(w)) }));
  const ruled = new Set(loadIpaRulings().map((r) => `${r.id}\t${r.ipa}`));
  const hits = ipaMismatches(words, min, minEdits);
  console.log(`${words.length} word cards with an IPA · ${hits.length} at skeleton distance ≥ ${min} and ≥ ${minEdits} edits\n`);
  for (const h of hits) {
    // Another headword that fits better is a clue to where the IPA came from.
    let best: { term: string; d: number } | undefined;
    for (const o of skeletons) {
      if (o.lemma === lemmaOf(h.w)) continue;
      const d = distance(h.ipaSk, o.sk);
      if (d < (best?.d ?? h.own)) best = { term: o.term, d };
    }
    console.log(
      `${ruled.has(`${h.w.id}\t${h.w.ipa}`) ? 'ruled ' : 'UNREAD'} ${h.own.toFixed(2)} ${String(h.edits).padStart(2)}  `
      + `${h.w.id.padEnd(36)} /${h.w.ipa}/  ${h.orthSk} vs ${h.ipaSk}`
      + (best ? `  ← fits ${best.term} (${best.d.toFixed(2)})` : ''));
  }
}
