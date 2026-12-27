// The one search over the lexicon.
//
// It lived inside `views/Words.tsx` and was reachable only by opening that tab —
// which is fine for "show me the food words" and wrong for the question people
// actually reach for a phone to answer: **what does this word mean?** That
// question is asked in the middle of a book, a chat, a lecture, and the app it
// is asked of is whichever one is fewest taps away. Now it is a magnifier in the
// top bar on every surface, and this module is what both doors call, so the
// ranking cannot drift into two versions of itself.
import { WORDS } from '../data/index.ts';
import { OTHER_SPELLINGS } from './spellings.ts';
import type { Word } from '../types.ts';

/** How many hits to render. The list is a look-up aid, not a results page: past
 *  a couple of dozen rows nobody is reading, they are refining the query. */
export const MAX_HITS = 40;

/** The shortest query worth ranking. Below this every second word in the corpus
 *  matches and the list is noise. */
export const MIN_QUERY = 2;

/** Fold the German for search: umlauts and ß are the two things a learner on an
 *  English keyboard cannot type, and a search that demands them is a search that
 *  fails on *Übung*, *schön* and *heiß* — which is most of the words anyone looks
 *  up in a hurry. Same folding the matcher uses, kept local because this is a
 *  presentation concern and does not want a dependency on the study path. */
const clean = (s: string) => s.normalize('NFC').replace(/\p{Cf}/gu, '').replace(/₂/g, '2'); // CO₂ is CO2

/** ASCII without `^` and backtick (Unicode counts both as diacritics), and Latin-1 without the soft hyphen (a format character). All of
 *  the first and nearly all of the corpus is one of the two, and neither needs the
 *  Unicode passes below, which were most of what the first search cost. */
const ASCII = /^[\x20-\x5d\x5f\x61-\x7e]*$/;
const LATIN = /^[\x20-\x7e\xa1-\xac\xae-\xff]*$/;
const lower = (s: string) => (LATIN.test(s) ? s : clean(s)).toLowerCase();
const unmark = (s: string) => ASCII.test(s) ? s : s.normalize('NFD').replace(/\p{Diacritic}/gu, '');

export function fold(s: string): string {
  if (ASCII.test(s)) return s.toLowerCase();
  // NFC and no format characters first: a soft hyphen or zero-width space in a
  // pasted *Woh­nung* missed the card while the dictionary found it, and the
  // sheet said "not a Lexi card" about an A1 word (2026-11-20).
  return unmark(lower(s)
    .replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ß/g, 'ss'));
}

/** The same word as an English keyboard spells it under the German convention:
 *  *ä* as *ae*, *ö* as *oe*, *ü* as *ue*. `fold` answers a learner who drops the
 *  umlaut (*Ubung*); this answers one who writes it out (*Uebung*), which is
 *  what the owner's own class lists do and what a search that folded only one
 *  way returned nothing for *Geschwindigkeitsbeschraenkung* (2026-11-14). */
export function foldDigraph(s: string): string {
  return unmark(lower(s)
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss'));
}

/** `term` carries the article for nouns ("das Haus"), which is right on a card
 *  and wrong for matching: without stripping it, *nothing a learner types for a
 *  noun is ever an exact or a prefix hit*. Measured — searching "haus" put
 *  `das Haus` fourth, behind *Autohaus*, *Gasthaus* and *Gehäuse*, because the
 *  only rung it could reach was "contains". Both forms are matched, so typing
 *  the article still works. */
const ARTICLE = /^(?:der|die|das)\s+/i;

/** A gloss is often several senses — "restaurant, inn, guesthouse". Ranked as a
 *  whole string, only the first sense can ever be a prefix hit. */
function senses(en: string): string[] {
  return en.split(/[,;]/).map((p) => fold(p)).filter(Boolean);
}

const byGerman = new Intl.Collator('de');

/** Rank: exact, then prefix, then anywhere — German side before English, because
 *  someone typing "Haus" wants *das Haus* and not the four English glosses that
 *  happen to contain the letters. Ties break on the shorter headword, so the
 *  base word beats its compounds. */
export function search(q: string): Word[] {
  const f = fold(q.trim());
  if (f.length < MIN_QUERY) return [];
  const out: { w: Word; score: number }[] = [];
  for (const k of keys()) {
    let score = -1;
    if (k.de.some((s) => s === f)) score = 0;
    else if (k.de.some((s) => s.startsWith(f))) score = 1;
    else if (k.en.some((e) => e === f)) score = 2;
    else if (k.en.some((e) => e.startsWith(f))) score = 3;
    else if (k.bare.some((s) => s.includes(f))) score = 4;
    else if (k.en.some((e) => e.includes(f))) score = 5;
    if (score >= 0) out.push({ w: k.w, score });
  }
  out.sort((a, b) => a.score - b.score
    || a.w.term.length - b.w.term.length
    || byGerman.compare(a.w.term, b.w.term));
  return out.slice(0, MAX_HITS).map((h) => h.w);
}

/** The folded keys, built once per lexicon rather than once per keystroke — it was
 *  folding all 11,000 terms on every letter typed. Rebuilt when words are added
 *  (the learner's own words join `WORDS` in place, so length is the signal). */
type Keys = {
  w: Word;
  /** Every way to type the headword: with its article and without, the umlaut dropped and
   *  written out, and any other accepted spelling. Most words need only one of them. */
  de: string[];
  /** Without the article: where a query may match in the middle. */
  bare: string[];
  en: string[];
};
let built: { src: Word[]; n: number; keys: Keys[] } | null = null;
function keys(): Keys[] {
  if (built && built.src === WORDS && built.n === WORDS.length) return built.keys;
  const keys = WORDS.map((w) => {
    const bareTerm = w.term.replace(ARTICLE, '');
    const bare = spellings(bareTerm);
    const de = bareTerm === w.term ? bare : [...spellings(w.term), ...bare];
    const other = OTHER_SPELLINGS[w.term];
    return { w, de: other ? [...de, ...other.map(fold)] : de, bare, en: senses(w.en ?? '') };
  });
  built = { src: WORDS, n: WORDS.length, keys };
  return keys;
}

/** The umlaut dropped, and written out where that differs. */
function spellings(term: string): string[] {
  const a = fold(term);
  if (ASCII.test(term)) return [a];
  const b = foldDigraph(term);
  return a === b ? [a] : [a, b];
}
