// Emit `public/data/freq.json` — the card-id → rank map the session builder uses
// to put the commonest words in a CEFR band first.
//
// ## Why this was rewritten *(2026-09-09)*
//
// The projection used to read `provenance.json`, which carries a rank only for
// cards that were **discovered through** a frequency list. That is a rank for the
// cards nobody needed one for. Measured: **87 of 1,170 A1 cards**, and not one of
// `sein`, `haben`, `werden`, `gehen`, `Zeit`, `Kind`, `nicht`, `ich` or `gut`.
//
// `byFrequency` sorts unranked cards *last*, so every one of those fell into a tail
// ordered by nothing but position in the build — and `grillen` was introduced 70th
// against `sein` at 118th. That is the persona complaint from Round 4, surviving the
// fix that was written for it: the sort was correct and the signal was missing.
//
// The ranking that fixes it was already in the repo. `data/kernwortschatz.tsv` has
// been the coverage target for `npm run corpus:kernwortschatz` since it arrived, and
// it covers what provenance does not: **5,307 of the 6,844 word cards, 1,010 of
// 1,170 at A1**, `sein` at 4 and `grillen` at 8,451. The old projection's 87 was
// never going to grow — a card only earned a rank by being *found* through the list.
//
// ## Which of the four rankings, and why not a blend
//
// The reference is four lists — `gesamt`, `zeitung` (print), `forum` (spoken-ish),
// `kinder` — and the disagreements between them are the point of having four. They
// are also why a blend is refused here: averaging four register rankings invents a
// fifth that nobody validated, and this file feeds a scheduler, not a report.
//
// **`gesamt` is the ordering rank**, because it is the one ranking that is not about
// a register and Lexi does not know which register its learner needs. The other
// three stay where they are useful — in `corpus:kernwortschatz`, as the instrument
// that finds *holes*. A row the balanced list does not rank at all falls back to its
// best position among the other three: it is the same kind of number over a
// sub-corpus, and a word that is 200th in children's material is a word a learner
// meets early whatever the whole corpus says.
//
// The scale-mixing that implies is bounded by where the number is used: the sort is
// **CEFR band first, rank second**, so a rank is only ever compared against other
// cards of the same level. It decides which of two A1 cards comes first. It never
// decides that an A1 card comes before a B2 one.
//
// ## The tail, and why it is offset rather than merged
//
// 171 cards carry a provenance rank and no reference rank, and printing them says
// what they are: `der Berliner` (521), `der Wiener` (756), `der Hamburger`, `der
// Frankfurter`, `der Salzburger`, `die Bundespolizei`, `die Unfallstelle`,
// `der Schiedsrichter`. Demonyms and news vocabulary — high in a newswire count,
// and not words to teach in week one. Those are the same class `corpus:candidates`
// now filters out of the authoring queue.
//
// So they keep their rank *behind* the reference: `CORE_CEILING + provenanceRank`.
// A word the core list has never heard of does not outrank one it ranks 9,000th.
//
// ## Licence
//
// This is the change that makes the reference **ship**, where before it was build
// time only, so `ATTRIBUTIONS.md` §6 is updated with it. The obligation is already
// met: the source is CC BY-SA 4.0 and `public/data/*` is already CC BY-SA 4.0 via
// Wiktionary. It is named here because a ranking is closer to fact than to
// expression but is still somebody's work, and VISION's open decision 2a says that
// is a call to make out loud rather than by quietly sorting a list.
//
// ## What it costs
//
// The file goes from 50 KB to 135 KB, **16 KB to 44 KB gzipped**, and it is fetched
// in parallel with `cards.json` (294 KB gz) on the boot path. That is a real 28 KB
// against work that spent a whole track buying bytes back, and it is the right
// trade: the alternative is a scheduler that introduces `so` before `sein`. It stays
// optional by construction — a failed fetch leaves the index empty and the sort falls
// back to corpus order, which is exactly what 71% of the corpus had anyway.
//
// Deterministic, needs no network, touches nothing but its own output.
//
// Run: npm run corpus:freq
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadFrequency } from './sources/frequency.ts';
import { encodeFreq, decodeFreq } from '../../src/lib/freq.ts';

const ROOT = join(import.meta.dirname, '..', '..');
const PROVENANCE = join(ROOT, 'public/data/provenance.json');
const VOCAB = join(ROOT, 'public/data/vocab.json');
const TSV = join(import.meta.dirname, 'data', 'kernwortschatz.tsv');
const OUT = join(ROOT, 'public/data/freq.json');

/** The reference ranks 10,000 lemmas per list. Anything ranked only by the older
 *  projection sorts after all of them. */
const CORE_CEILING = 10_000;
type Corpus = 'gesamt' | 'zeitung' | 'forum' | 'kinder';
const CORPORA: Corpus[] = ['gesamt', 'zeitung', 'forum', 'kinder'];

interface ProvRow { id: string; freqRank: number | null }
interface VocabRow { id: string; term: string; level: string; kind?: string; pos?: string }

/** Lifted from `kernwortschatz.ts`, deliberately, and the duplication is the lesser
 *  evil: that script is a *report* and this one writes a shipped file, so a change
 *  to one must not silently change the other. `kernwortschatz.test.ts` pins the
 *  shared cases. */
const STEM_FORMS: Record<string, string[]> = {
  ander: ['andere', 'anderer', 'anderes'],
  sonstig: ['sonstige', 'sonstiger', 'sonstiges'],
  jeglich: ['jegliche', 'jeglicher', 'jegliches'],
  irgendein: ['irgendeine', 'irgendeiner', 'irgendeines'],
  letzt: ['letzte', 'letzter', 'letztes'],
  keine: ['kein'], jede: ['jeder'], viele: ['viel'], wenige: ['wenig'], lange: ['lang'],
};

/** No article, no reflexive, no government: `sich erinnern an + A` and `erinnern`
 *  are one lemma to a frequency list. The government strip is load-bearing — 47
 *  governed cards were invisible to the coverage check for want of it. */
export const fold = (t: string) => t
  .replace(/^(der|die|das)\s+/i, '')
  .replace(/^sich\s+/i, '')
  .replace(/(\s+\p{L}+)?\s+\+\s+[ADG]$/iu, '')
  .trim()
  .toLowerCase();

/** form → best rank, built once. First row wins on a duplicate form, which is the
 *  higher-ranked one because the file is in rank order. */
function referenceRanks(): Map<string, number> {
  const byForm = new Map<string, number>();
  for (const line of readFileSync(TSV, 'utf8').split('\n')) {
    if (!line || line.startsWith('#')) continue;
    const [cell, ...cols] = line.split('\t');
    if (!cell) continue;
    const rank: Partial<Record<Corpus, number>> = {};
    CORPORA.forEach((c, i) => { const v = cols[i]; if (v && v !== '-') rank[c] = Number(v); });
    const others = CORPORA.slice(1).map((c) => rank[c]).filter((n): n is number => n != null);
    const r = rank.gesamt ?? (others.length ? Math.min(...others) : null);
    if (r == null) continue;
    const forms = cell.split(',').map((s) => s.trim()).filter(Boolean);
    for (const f of [...forms, ...forms.flatMap((x) => STEM_FORMS[x.toLowerCase()] ?? [])]) {
      const k = f.toLowerCase();
      if (!byForm.has(k)) byForm.set(k, r);
    }
  }
  return byForm;
}

// ## Without the download *(2026-12-25)*
//
// The reference list is a maintainer download and a cloud checkout has none, so a
// batch written there had no way to keep `freq.json` in step with the corpus, and
// `corpus:validate` refuses a file written against another card order. `new-cards.ts`
// only appends: the cards the file was written against are the first `n`, and their
// ranks still hold. They are carried over and the new cards stay unranked, which
// sorts them last in their band, until this runs again where the list is.
if (!existsSync(TSV)) {
  const ids = (JSON.parse(readFileSync(VOCAB, 'utf8')) as VocabRow[]).map((w) => w.id);
  const old = JSON.parse(readFileSync(OUT, 'utf8')) as { n: number };
  const kept = decodeFreq(old, ids.slice(0, old.n));
  if (!kept) {
    console.error(`✗ ${TSV} is missing and freq.json does not match the first ${old.n} cards. Nothing written.`);
    process.exit(1);
  }
  writeFileSync(OUT, JSON.stringify(encodeFreq(ids, kept)) + '\n');
  console.warn(`⚠ ${TSV} missing: kept ${Object.keys(kept).length} ranks, ${ids.length - old.n} new cards left unranked. Run corpus:freq again where the download is.`);
  process.exit(0);
}

const reference = referenceRanks();

/** A fixed phrase is no lemma, so no frequency list ranks it — and unranked cards
 *  sort last, which put *Wie spät ist es?* behind every ranked A1 word. A phrase is
 *  ranked as common as its **rarest** word: a chunk cannot be met more often than
 *  any of its parts. Every word must be ranked; one unknown word leaves the phrase
 *  unranked rather than guessed. */
function phraseRank(w: VocabRow): number | null {
  if (w.pos !== 'phrase') return null;
  const words = w.term.replace(/[.!?,…–]/g, ' ').split(/\s+/).filter(Boolean);
  let worst = 0;
  for (const x of words) {
    const r = reference.get(fold(x));
    if (r == null) return null;
    worst = Math.max(worst, r);
  }
  return words.length ? worst : null;
}
const vocab: VocabRow[] = JSON.parse(readFileSync(VOCAB, 'utf8'));
const prov: ProvRow[] = JSON.parse(readFileSync(PROVENANCE, 'utf8'));
const live = new Set(vocab.map((w) => w.id));
const provRank = new Map<string, number>();
let dangling = 0;
for (const row of prov) {
  if (row.freqRank == null) continue;
  // A rank for a card the corpus no longer ships is dead weight in a file the app
  // loads at boot. The id-map merges (see src/data/idmap.ts) retire ids routinely.
  if (!live.has(row.id)) { dangling++; continue; }
  provRank.set(row.id, row.freqRank);
}

// ## The newswire tail *(2026-10-16)*
//
// A card authored by hand — the family members `corpus:families` proposes, a word
// off a course-book page — has no provenance rank, because it was not *found*
// through a list, even when it was chosen *by* one. 2,613 cards had no rank and
// sorted in build order within their band, and a C1 *Wärme* waited behind a C1
// *Gänze*. The Leipzig news list (CC BY 4.0, the same source provenance ranks came
// from) ranks the headword's own surface form, and that rank joins provenance's
// tier — offset past the reference, so it still never outranks a word the core list
// knows. The raw list is a maintainer download; without it the tier is skipped,
// loudly, rather than shipping a file that silently lost 2,000 ranks.
const LEIPZIG = join(import.meta.dirname, 'data', 'raw', 'leipzig-words.txt');
const newswire = new Map<string, number>();
if (existsSync(LEIPZIG)) for (const e of loadFrequency(LEIPZIG)) newswire.set(e.word.toLowerCase(), e.rank);
else console.warn(`  ⚠ ${LEIPZIG} missing — the newswire tail is skipped (run corpus:fetch first)`);

const out: Record<string, number> = {};
let fromReference = 0;
let fromProvenance = 0;
let fromNewswire = 0;
for (const w of vocab) {
  // The 110 `kind: 'grammar'` rows are filtered at load (`src/data/index.ts`) and
  // never reach a session, so a rank for one is a byte the app downloads to drop.
  if (w.kind === 'grammar') continue;
  const r = reference.get(fold(w.term)) ?? phraseRank(w);
  if (r != null) { out[w.id] = r; fromReference++; continue; }
  const p = provRank.get(w.id);
  if (p != null) { out[w.id] = CORE_CEILING + p; fromProvenance++; continue; }
  const n = w.pos === 'phrase' ? undefined : newswire.get(fold(w.term));
  if (n != null) { out[w.id] = CORE_CEILING + n; fromNewswire++; }
}

// By position in `vocab.json`, which `cards.json` twins, with the count and a hash
// of the id order (see `encodeFreq` in src/lib/freq.ts). It was an id → rank map
// until 2026-11-21: 89 KB gzipped on the boot path, nearly all of it ids the boot
// fetch of `cards.json` already carries.
const sorted = out;
writeFileSync(OUT, JSON.stringify(encodeFreq(vocab.map((w) => w.id), out)) + '\n');

const covered = Object.keys(sorted).length;
const words = vocab.filter((w) => w.kind !== 'grammar');
const a1 = words.filter((w) => w.level === 'A1');
const a1Covered = a1.filter((w) => sorted[w.id] != null).length;
const pct = (n: number, d: number) => `${((n / d) * 100).toFixed(1)}%`;
const bytes = readFileSync(OUT).length;

console.log(`freq.json: ${covered} of ${words.length} cards (${pct(covered, words.length)}), ${(bytes / 1024).toFixed(0)} KB`);
console.log(`  ${fromReference} from the Kernwortschatz reference, ${fromProvenance} from provenance, ${fromNewswire} from the newswire tail (both offset past ${CORE_CEILING})`);
console.log(`  A1: ${a1Covered} of ${a1.length} (${pct(a1Covered, a1.length)}) — this is the band the first session comes from`);
if (dangling) console.log(`  skipped ${dangling} rank(s) for ids the corpus no longer ships`);
if (covered < words.length) {
  console.log(`  ${words.length - covered} cards have no rank; they sort after ranked ones (see byFrequency in src/lib/freq.ts).`);
}
