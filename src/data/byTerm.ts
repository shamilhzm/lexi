// A card by its term, on its own *(moved out of course.ts, 2026-11-30)*.
//
// It needs only the lexicon. In `course.ts` it carried the course's whole index
// with it: when Themen's Konnektoren page imported it, the entry chunk grew from
// 275.2 to 317.6 KB gzipped, past its 285 KB ceiling (`scripts/budget.ts`), and
// every learner would have downloaded the course before first paint. `course.ts`
// re-exports it, so the course's own importers are unchanged.

import { WORDS } from './index.ts';
import type { Word } from '../types.ts';

let byTerm: Map<string, Word> | null = null;
let byTermFor: Word[] | null = null;
let byTermN = 0;
/** A card by its exact term (`der Tisch`), or by its article-stripped headword.
 *  Rebuilt when the lexicon grows — the learner's own words join `WORDS` in place. */
export function cardByTerm(term: string): Word | undefined {
  if (!byTerm || byTermFor !== WORDS || byTermN !== WORDS.length) {
    byTerm = new Map();
    for (const w of WORDS) {
      const k = w.term.toLowerCase();
      if (!byTerm.has(k)) byTerm.set(k, w);
    }
    for (const w of WORDS) {
      const bare = w.term.replace(/^(der|die|das)\s+/i, '');
      if (bare === w.term) continue; // no article: the first pass has it
      const k = bare.toLowerCase();
      if (!byTerm.has(k)) byTerm.set(k, w);
    }
    byTermFor = WORDS;
    byTermN = WORDS.length;
  }
  return byTerm.get(term.toLowerCase());
}

let exact: Map<string, Word> | null = null;
let exactFor: Word[] | null = null;
let exactN = 0;
/** A card by its exact term, article and case included (*der Morgen*). Jetzt's,
 *  Wortbau's and the welcome's lookup; moved here from `JetztSlot.tsx` so the feed
 *  can load those slots lazily (2026-12-01). */
export function cardForTerm(term: string): Word | undefined {
  if (!exact || exactFor !== WORDS || exactN !== WORDS.length) {
    exact = new Map();
    for (const w of WORDS) if (!exact.has(w.term)) exact.set(w.term, w);
    exactFor = WORDS;
    exactN = WORDS.length;
  }
  return exact.get(term);
}
