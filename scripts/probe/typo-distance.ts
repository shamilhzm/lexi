// Would a second edit in `nearHeadword` (`src/lib/coverage.ts`) be safe?
//
//   node scripts/probe/typo-distance.ts [sample=60000]
//
// Two questions, each by word length, both against a rule that offers the one
// nearest card within two edits and only when none is within one:
//
//  (a) **Wrong offers.** Real German words that are no card (dictionary headwords
//      and forms in `public/data/lex/`) and that the app could not read, so
//      `nearHeadword` would be asked. An offer for one of them is wrong by
//      definition, or at best a guess at a relative.
//  (b) **Typos.** Card headwords with two slips put in: two of transposition,
//      umlaut lost, letter doubled, neighbour key (German layout) and letter
//      dropped, seeded, so a run repeats. A typo that reads as a word is skipped,
//      as the app would never ask about it.
//
// Today's one-edit rule is measured on the same words.
import '../corpus/shim.ts';
import { readFileSync, readdirSync } from 'node:fs';
import { buildMatcher } from '../../src/lib/matcher.ts';
import { excludedReason, nearHeadword, respellings } from '../../src/lib/coverage.ts';
import type { Word } from '../../src/types.ts';

const SAMPLE = Number(process.argv[2] ?? 60000);
const json = (p: string) => JSON.parse(readFileSync(`public/data/${p}`, 'utf8'));
const words = json('vocab.json') as Word[];
const matcher = buildMatcher(words.filter((w) => w.kind === 'word'), json('inflections.json'));

let state = 1;
const rand = (n: number) => { state = (state * 48271) % 2147483647; return state % n; };

/** Optimal string alignment: a transposition is one edit, as in `withinOne`. */
function distance(a: string, b: string): number {
  if (Math.abs(a.length - b.length) > 2) return 3;
  let two: number[] = [], one = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(one[j] + 1, cur[j - 1] + 1, one[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) cur[j] = Math.min(cur[j], two[j - 2] + 1);
    }
    two = one; one = cur;
  }
  return one[b.length];
}

/** The string with up to two letters taken out: two words within two edits share one. */
function deletions(s: string): Set<string> {
  const out = new Set([s]);
  for (let i = 0; i < s.length; i++) {
    const a = s.slice(0, i) + s.slice(i + 1);
    out.add(a);
    for (let j = i; j < a.length; j++) out.add(a.slice(0, j) + a.slice(j + 1));
  }
  return out;
}

// The heads `nearHeadword` looks among.
const heads: { head: string; term: string }[] = [];
for (const w of words) {
  if (w.kind !== 'word') continue;
  const head = w.term.replace(/^(der\/die|der|die|das|sich)\s+/i, '').toLowerCase();
  if (!head.includes(' ')) heads.push({ head, term: w.term });
}
const index = new Map<string, number[]>();
heads.forEach((h, i) => {
  for (const d of deletions(h.head)) {
    const l = index.get(d);
    if (l) l.push(i); else index.set(d, [i]);
  }
});

/** The terms nearest to `t` within two edits, and how far they are. */
function nearest(t: string): { d: number; terms: Set<string> } {
  const seen = new Set<number>();
  let d = 3;
  const terms = new Set<string>();
  for (const key of deletions(t)) {
    for (const i of index.get(key) ?? []) {
      if (seen.has(i)) continue;
      seen.add(i);
      const k = distance(t, heads[i].head);
      if (k === 0 || k > 2 || k > d) continue;
      if (k < d) { d = k; terms.clear(); }
      terms.add(heads[i].term);
    }
  }
  return { d, terms };
}

const wordIn = (s: string) => {
  const seg = matcher.annotate(s).find((x) => x.isWord);
  return seg?.text === s ? seg : null;
};
/** Would the app leave this token unread (and so ask `nearHeadword`)? */
const unread = (t: string) => !excludedReason(t) && !wordIn(t)?.word
  && !respellings(t).some((v) => { const s = wordIn(v); return s?.word && !s.viaCompound; });

const BANDS = ['5-6', '7-8', '9-10', '11-13', '14+'] as const;
const band = (n: number) => (n <= 6 ? 0 : n <= 8 ? 1 : n <= 10 ? 2 : n <= 13 ? 3 : 4);
const pct = (a: number, b: number) => (b ? `${((100 * a) / b).toFixed(1)}%` : '-').padStart(7);
const table = (title: string, cols: string[], rows: number[][], show: (r: number[]) => string[]) => {
  console.log(`\n${title}\nletters ${cols.map((c) => c.padStart(14)).join('')}`);
  const total = rows[0].map((_, i) => rows.reduce((s, r) => s + r[i], 0));
  [...rows, total].forEach((r, i) => console.log((BANDS[i] ?? 'all').padEnd(8) + show(r).map((c) => c.padStart(14)).join('')));
};

// (a)
const real = new Set<string>();
const keep = (w: string) => { if (/^\p{L}{5,}$/u.test(w)) real.add(w.toLowerCase()); };
for (const file of readdirSync('public/data/lex')) {
  if (!/^\d+\.json$/.test(file)) continue;
  const shard = json(`lex/${file}`) as { e: { w: string; f?: string[] }[]; f: Record<string, string> }; // f: form → its lemma
  for (const e of shard.e) { keep(e.w); e.f?.forEach(keep); }
  Object.keys(shard.f).forEach(keep);
}
const all = [...real].sort();
const cardHeads = new Set(heads.map((h) => h.head));
const step = Math.max(1, all.length / SAMPLE);
const a = BANDS.map(() => [0, 0, 0, 0]); // asked, one-edit offer, nothing within one, two-edit offer
for (let i = 0; i < all.length; i += step) {
  // Capitalised, as a noun stands in a text; the matcher reads either case.
  const t = all[Math.floor(i)];
  if (cardHeads.has(t) || !(unread(t) && unread(t[0].toUpperCase() + t.slice(1)))) continue;
  const row = a[band(t.length)];
  row[0]++;
  if (nearHeadword(t, words)) row[1]++;
  const n = nearest(t);
  if (n.d > 1) { row[2]++; if (n.d === 2 && n.terms.size === 1) row[3]++; }
}
console.log(`${all.length} distinct dictionary words of 5+ letters; every ${step.toFixed(2)}th looked at`);
table('(a) wrong offers for correctly spelled words that are no card', ['words', 'one edit', 'two edits adds', 'of all words'], a,
  (r) => [String(r[0]), pct(r[1], r[0]).trim(), pct(r[3], r[2]).trim(), pct(r[3], r[0]).trim()]);

// (b)
const KEYS = ['qwertzuiopü', 'asdfghjklöä', 'yxcvbnm'];
const beside = (c: string) => {
  const row = KEYS.find((r) => r.includes(c));
  if (!row) return null;
  const i = row.indexOf(c);
  return [row[i - 1], row[i + 1]].filter(Boolean)[rand(i === 0 || i === row.length - 1 ? 1 : 2)];
};
const SLIPS: ((s: string) => string | null)[] = [
  (s) => { const i = rand(s.length - 1); return s[i] === s[i + 1] ? null : s.slice(0, i) + s[i + 1] + s[i] + s.slice(i + 2); },
  (s) => (/[äöü]/.test(s) ? s.replace(/[äöü]/, (c) => ({ ä: 'a', ö: 'o', ü: 'u' })[c]!) : null),
  (s) => { const i = rand(s.length); return s.slice(0, i) + s[i] + s.slice(i); },
  (s) => { const i = rand(s.length), c = beside(s[i]); return c ? s.slice(0, i) + c + s.slice(i + 1) : null; },
  (s) => { const i = rand(s.length); return s.slice(0, i) + s.slice(i + 1); },
];
const b = BANDS.map(() => [0, 0, 0, 0, 0]); // typos, right, different, tied, nothing within two
const long = heads.filter((h) => h.head.length >= 5);
const per = Math.max(1, Math.round(30000 / long.length));
for (const h of long) {
  for (let k = 0; k < per; k++) {
    let t = h.head;
    for (let done = 0, tries = 0; done < 2 && tries < 20; tries++) {
      const next = SLIPS[rand(SLIPS.length)](t);
      if (next && next !== t) { t = next; done++; }
    }
    if (t.length < 5 || distance(t, h.head) !== 2 || !unread(t)) continue;
    const row = b[band(h.head.length)], n = nearest(t);
    row[0]++;
    if (!n.terms.size) row[4]++;
    else if (n.terms.size > 1) row[3]++;
    else if (n.terms.has(h.term)) row[1]++;
    else row[2]++;
  }
}
table('(b) two-slip typos of card headwords: the nearest card', ['typos', 'the right one', 'another', 'tied', 'none'], b,
  (r) => [String(r[0]), ...r.slice(1).map((x) => pct(x, r[0]).trim())]);

console.log('\nthe three from the backlog:');
for (const t of ['verantwörtlung', 'tatschalg', 'äusserrungen']) {
  const n = nearest(t);
  console.log(`  ${t.padEnd(18)} unread ${unread(t)} · today ${nearHeadword(t, words)?.term ?? '-'} · nearest ${n.terms.size ? `${[...n.terms].join(', ')} (${n.d})` : 'none within two'}`);
}
