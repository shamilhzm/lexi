// Attested inflections for every card — Phase 2 of docs/DICTIONARY.md.
//
// ## What this replaces, and why it is not a replacement
//
// `matcher.ts` de-inflects with hand-written rules: `conjugate()` for verbs, a
// plural former for nouns, suffix stripping for adjectives, and a set of tables
// (`EXTRA_VERB_FORMS`, `SUPPLETIVE`, `EXTRA_CLOSED_FORMS`) for what the rules
// cannot reach. Those rules are good and they are also, necessarily, a guess:
// German inflection is regular enough to generate and irregular enough that
// generating it is wrong a few percent of the time, and every wrong guess is
// either a miss in the reading meter or a claim on the wrong lemma.
//
// The same Wiktionary download the lookup layer is built from carries **attested**
// tables — *Gott* has 31 forms, *Wimper* 12 — for the words it covers. So the
// rules stay as the fallback for everything Wiktionary lacks, and where it has
// an answer, the answer is used instead of derived.
//
// ## The output is per *card*, not per headword
//
// The matcher indexes forms against corpus `Word`s. A form that resolves to a
// German word Lexi does not teach is of no use to it — that is the lookup layer's
// job — so this emits only the inflections of the 6,520 cards, which is a file
// small enough to load at boot beside `cards.json` rather than a 18 MB shard set.
//
// The reading itself is `attested.ts` *(2026-12-12)*, shared with the authoring gate.
import './shim.ts';
import { PATHS } from './config.ts';
import { loadCorpus } from './lib.ts';
import { attestedForms, KAIKKI } from './attested.ts';
import { existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = join(process.cwd(), 'public', 'data', 'inflections.json');
if (!existsSync(KAIKKI)) {
  console.error(`✗ ${KAIKKI} is missing: run the corpus download first. Nothing written.`);
  process.exit(1);
}
const corpus = loadCorpus(PATHS.vocab).filter((w) => w.kind === 'word');
const { forms: out, entries, matchedCards, entriesSetAside } = await attestedForms(corpus);
let formsKept = 0;

const rows: Record<string, string[]> = {};
for (const [id, set] of out) {
  if (!set.size) continue;
  rows[id] = [...set].sort();
  formsKept += set.size;
}
writeFileSync(OUT, JSON.stringify(rows));

const kb = (n: number) => (n / 1024).toFixed(0) + ' KB';
console.log(`wiktionary entries with a table   ${entries.toLocaleString()}`);
console.log(`cards matched                     ${matchedCards.toLocaleString()} of ${corpus.length.toLocaleString()}  (${(matchedCards / corpus.length * 100).toFixed(1)}%)`);
console.log(`cards with at least one form      ${Object.keys(rows).length.toLocaleString()}`);
console.log(`attested forms                    ${formsKept.toLocaleString()}   (mean ${(formsKept / Object.keys(rows).length).toFixed(1)} per card)`);
console.log(`entries set aside by gender       ${entriesSetAside.toLocaleString()}`);
console.log(`file                              ${kb(JSON.stringify(rows).length)}`);
console.log(`→ ${OUT}`);
