// The per-word drill, swept over the real corpus.
//
// The rules in `meaningOptions` are the kind that hold for the first hundred
// words you try by hand and fail on the two hundredth: a part of speech with too
// few members to fill four options, a gloss whose only distractors are its own
// synonyms, a `syn` list written in one direction. So this asks the shipped
// vocab.json, every row of it, rather than a fixture of six.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { registerWords } from '../data/index.ts';
import { resetSurfaceIndex } from '../lib/surface.ts';
import { QUALIFIED_PLURALS } from '../data/qualified-plurals.ts';
import { meaningOptions, meaningPool, reversePool, glossOverlap, eligibleModes, pluralNearMisses, pluralsOf, askablePlural } from './drills.tsx';
import { stepsFor } from '../components/WordDrill.tsx';
import type { Word } from '../types.ts';

const corpus: Word[] = JSON.parse(readFileSync('public/data/vocab.json', 'utf8'));
const words = corpus.filter((w) => w.kind === 'word');
registerWords(corpus);
resetSurfaceIndex();

/** `meaningOptions` scans the whole lexicon per call, so building it for all
 *  6,600 cards four times over costs a minute of every test run. Once, on a
 *  fifth of them, taken by stride so the sample walks every level, part of
 *  speech and sector in corpus order rather than clustering at A1. A systemic
 *  hole in the distractor rules shows up in 1,300 words; nothing here is looking
 *  for a single bad card. */
const SAMPLE = words.filter((_, i) => i % 5 === 0);
const OPTIONS = new Map(SAMPLE.map((w) => [w.id, meaningOptions(w)] as const));

describe('every word has something to drill', () => {
  // The whole reason `MeaningItem` exists. `eligibleModes` returns [] for a verb
  // or an adjective nobody has learned yet — no gender, no plural, and recall
  // gated on the flip being known — so without a recognition step the graduation
  // cap on a feed card would open an empty sheet on most of the corpus.
  it('starts with meaning, for every card in the corpus', () => {
    // Left as the scheduler sees it: `eligibleModes` is still the original three,
    // and for most of the corpus it is still empty — which is exactly why the
    // practice bank had to be a separate, wider list.
    const empty = words.filter((w) => eligibleModes(w).length === 0);
    expect(empty.length).toBeGreaterThan(1000);   // this is the common case, not an edge
    for (const w of words) expect(stepsFor(w)[0]).toBe('meaning');
  });

  it('gives every card in the corpus a run of at least three', () => {
    const thin = words.filter((w) => stepsFor(w).length < 3).map((w) => w.term);
    expect(thin.slice(0, 10)).toEqual([]);
  });

  it('asks a noun for its article and its plural somewhere in the run', () => {
    const tisch = words.find((w) => w.term === 'der Tisch')!;
    const runs = Array.from({ length: 20 }, () => stepsFor(tisch, ['Tisches', 'Tische']));
    for (const r of runs) expect(r[0]).toBe('meaning');
    // Ordering inside the run is shuffled, so membership is what can be asserted
    // — but a noun must be asked for its gender by *some* run, because that is
    // the single most useful mark on a German card.
    expect(runs.some((r) => r.includes('gender'))).toBe(true);
  });
});

describe('the meaning item is answerable and honest', () => {
  it('always offers a real choice, and the right answer is in it', () => {
    const thin: string[] = [];
    for (const w of SAMPLE) {
      const { options, correct } = OPTIONS.get(w.id)!;
      if (options.length < 2) { thin.push(w.term); continue; }
      expect(options[correct]).toBe(w.en);
    }
    expect(thin).toEqual([]);
  });

  it('fills four options for all but a handful', () => {
    // Not "always four": a rare part of speech genuinely has fewer usable
    // distractors, and padding it by relaxing the synonym rule would trade a
    // short question for a wrong one.
    const short = SAMPLE.filter((w) => OPTIONS.get(w.id)!.options.length < 4);
    expect(short.length / SAMPLE.length).toBeLessThan(0.02);
  });

  it('never repeats an option', () => {
    for (const w of SAMPLE) {
      const { options } = OPTIONS.get(w.id)!;
      expect(new Set(options.map((o) => o.toLowerCase())).size).toBe(options.length);
    }
  });

  it('never offers a synonym of the answer as a wrong answer', () => {
    // The failure this exists to prevent: the learner knows the German pair, the
    // card marks them wrong, and FSRS schedules a word they already had. It has
    // fired for real: `glossOverlap` used to drop tokens shorter than three
    // letters, so *to go* and *to go out* did not count as overlapping.
    const key = (t: string) => t.replace(/^(der|die|das)\s+/i, '').trim().toLowerCase();
    const byGloss = new Map<string, Word[]>();
    for (const w of words) {
      const list = byGloss.get(w.en) ?? [];
      list.push(w);
      byGloss.set(w.en, list);
    }
    for (const w of SAMPLE) {
      const syn = new Set(w.syn.map(key));
      if (!syn.size) continue;
      const { options, correct } = OPTIONS.get(w.id)!;
      for (const [i, o] of options.entries()) {
        if (i === correct) continue;
        // Every card that carries this gloss, not just the first — two German
        // words can share an English gloss, and checking only one of them is how
        // a sweep passes while the drill is still wrong.
        for (const other of byGloss.get(o) ?? []) expect(syn.has(key(other.term))).toBe(false);
      }
    }
  });

  it('never lets a synonym card\'s gloss into the pool, in either direction', () => {
    // The draw above is random, so it caught *springen* · "to hurry" one run in
    // forty (2026-12-14): *sich beeilen* shares the gloss of *eilen*, which
    // *springen* lists, and is nobody's synonym itself. The pool is what the dice
    // choose from, so sweep the pool and the answer is the same every run.
    const key = (t: string) => t.replace(/^(der|die|das)\s+/i, '').trim().toLowerCase();
    const byTerm = new Map<string, Word[]>(), listedBy = new Map<string, Word[]>();
    for (const o of words) {
      byTerm.set(key(o.term), [...(byTerm.get(key(o.term)) ?? []), o]);
      for (const t of o.syn) listedBy.set(key(t), [...(listedBy.get(key(t)) ?? []), o]);
    }
    const leaks: string[] = [];
    for (const w of SAMPLE) {
      const syns = [...w.syn.flatMap((t) => byTerm.get(key(t)) ?? []), ...(listedBy.get(key(w.term)) ?? [])];
      const banned = new Set(syns.filter((o) => o.id !== w.id).map((o) => o.en.trim().toLowerCase()));
      if (!banned.size) continue;
      for (const c of meaningPool(w)) {
        if (banned.has(c.en.trim().toLowerCase())) leaks.push(`${w.term} · ${c.term} "${c.en}"`);
      }
    }
    expect(leaks).toEqual([]);
  });

  it('never offers, for a gloss, a German word the corpus says means it', () => {
    // The reverse drill: "to hurry" in, four German words out. *springen* lists
    // *eilen*, so it is a right answer to "to hurry" for *eilen* and *sich beeilen*
    // alike, and the pool asked only the answer's own synonym list (2026-12-14).
    const key = (t: string) => t.replace(/^(der|die|das)\s+/i, '').trim().toLowerCase();
    const byGloss = new Map<string, Word[]>();
    for (const o of words) byGloss.set(o.en.toLowerCase(), [...(byGloss.get(o.en.toLowerCase()) ?? []), o]);
    const leaks: string[] = [];
    for (const w of SAMPLE) {
      const same = byGloss.get(w.en.toLowerCase()) ?? [w];
      const terms = new Set(same.map((o) => key(o.term)));
      const lists = same.flatMap((o) => o.syn.map(key));
      for (const c of reversePool(w)) {
        if (lists.includes(key(c.term)) || c.syn.some((t) => terms.has(key(t)))) leaks.push(`"${w.en}" · ${c.term}`);
      }
    }
    expect(leaks).toEqual([]);
    const beeilen = words.find((w) => w.term === 'sich beeilen')!;
    expect(reversePool(beeilen).map((w) => w.term)).not.toContain('springen');
  });

  it('keeps "to hurry" away from springen, whichever card carries it', () => {
    const springen = words.find((w) => w.term === 'springen')!;
    expect(meaningPool(springen).filter((w) => w.en === 'to hurry').map((w) => w.term)).toEqual([]);
  });
});

describe('glossOverlap', () => {
  it('catches a distractor that restates the answer', () => {
    expect(glossOverlap('car', 'the car')).toBe(true);
    expect(glossOverlap('to go', 'to go out')).toBe(true);
  });

  it('does not reject on function words alone', () => {
    // Every English gloss in the corpus shares "to" or "the" with half the
    // others; matching on those would leave no distractors at all.
    expect(glossOverlap('to run', 'to swim')).toBe(false);
    expect(glossOverlap('the house', 'the tree')).toBe(false);
  });

  it('is honest about what it cannot see', () => {
    // No shared token, same meaning. This is the case `meaningOptions` closes
    // with the corpus's `syn` field instead — see its note.
    expect(glossOverlap('to start', 'to begin')).toBe(false);
  });
});

// Persona pass, 2026-11-20: a due `cloze` for a card alone in its part of speech
// at its level rendered nothing in Üben. `canAsk` said yes; the item, drawing
// distractors from the level only, had none. Swept over every card, so the next
// lone particle cannot repeat it.
describe('a gap the session may ask is a gap the item can draw', () => {
  it('names the four cards that stranded Üben, and asks each', async () => {
    const { canAsk, clozeParts, clozeOptions } = await import('./drills.tsx');
    for (const term of ['jedermann', 'jawohl', 'irgendein', 'derjenige']) {
      const w = words.find((x) => x.term === term)!;
      const p = clozeParts(w, []);
      expect(p, `${term} has a gap`).not.toBeNull();
      expect(canAsk('cloze', w), term).toBe(true);
      expect(clozeOptions(w, p!.blank)!.options.length, term).toBeGreaterThanOrEqual(2);
    }
  });
  // The item needs one distractor of the same part of speech at any level, so
  // the condition is a property of the corpus, not of each card: no part of
  // speech may have a single member. (Calling the item for all 11k cards took
  // a minute; this is the same claim in a millisecond.)
  it('has no part of speech with a single card', () => {
    const byPos = new Map<string, string[]>();
    for (const w of words) byPos.set(w.pos, [...(byPos.get(w.pos) ?? []), w.term]);
    const alone = [...byPos].filter(([, ts]) => ts.length < 2).map(([pos, ts]) => `${pos}: ${ts[0]}`);
    expect(alone).toEqual([]);
  });
});

describe('the plural item never marks a dictionary plural wrong', () => {
  // The near-misses are built from the singular (*Porträt* → *Porträte*), and only
  // the card's own forms are kept out. So a form the card leaves out is offered as
  // wrong. On 2026-12-14 eighteen cards left out a form de.wiktionary lists without
  // comment, on rulings that cited no source; this pins the ones read that day.
  const card = (term: string) => words.find((w) => w.term === term)!;

  it('keeps every form a card states out of its near-misses', () => {
    const leaks: string[] = [];
    for (const w of words) {
      if (w.pos !== 'noun' || !askablePlural(w)) continue;
      const stated = new Set(pluralsOf(w).map((p) => p.replace(/^die\s+/, '').toLowerCase()));
      for (const n of pluralNearMisses(w)) if (stated.has(n.toLowerCase())) leaks.push(`${w.term} · ${n}`);
    }
    expect(leaks).toEqual([]);
  });

  it('offers none of the forms the 2026-12-14 reading restored', () => {
    const restored: [string, string][] = [
      ['das Porträt', 'Porträte'], ['der Toast', 'Toaste'], ['der Ballon', 'Ballone'],
      ['das Adverb', 'Adverben'], ['der Nikolaus', 'Nikoläuse'], ['der Bonus', 'Bonus'],
      ['die Creme', 'Cremen'], ['der Clan', 'Clane'],
    ];
    expect(restored.filter(([t, f]) => pluralNearMisses(card(t)).includes(f))).toEqual([]);
  });

  it('never calls a regional, rare or homograph plural wrong', () => {
    for (const [term, forms] of Object.entries(QUALIFIED_PLURALS)) {
      const c = card(term);
      expect(c, term).toBeDefined();
      const stated = pluralsOf(c).map((p) => p.replace(/^die\s+/, ''));
      for (const f of forms) {
        expect(stated, `${term}: ${f} is taught, so it needs no row`).not.toContain(f);
        expect(pluralNearMisses(c), term).not.toContain(f);
      }
    }
  });

  it('asks no plural of das Kölsch, which de.wiktionary says has none', () => {
    expect(askablePlural(card('das Kölsch'))).toBeNull();
  });
});
