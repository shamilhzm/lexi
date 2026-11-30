// How a chapter measures against the corpus: the one function `stories.test.ts`
// asserts on and `scripts/probe/stories.ts` prints, so the writer and the test see
// the same numbers.
//
// Every content word of a chapter is read with the app's own matcher (the reader's
// `coverageOf`), and sorted three ways:
//
//   at or below its level   a card the learner meets at this level or before
//   above its level         a card from a later level: allowed sparingly, because a
//                           graded reader needs 95–98% known words (Hu & Nation 2000)
//   not a card              not in the corpus at all — a gap, unless it is a name
//
// and once more against the course's order: a word **taught by now** is a card from
// an earlier level, or one whose home is this unit or an earlier one at this level,
// or one the chapter itself teaches. That is the spiral the course promises: a
// chapter is built out of what came before it.
import { coverageOf } from '../../lib/coverage.ts';
import { appMatcher } from '../../lib/appMatcher.ts';
import { homeUnitOf, unitsFor, cardByTerm } from '../course.ts';
import { storyDeclared, storyNames } from './names.ts';
import { ALL_LEVELS, type Word } from '../../types.ts';
import type { Story } from './types.ts';

export interface StoryReport {
  unit: string;
  words: number;
  /** Content tokens the meter counts (names and function words excluded). */
  counted: number;
  /** Share of counted tokens that are cards at or below the chapter's level. */
  level: number;
  /** Share taught by this unit in course order (see the header). */
  taught: number;
  above: string[];
  absent: string[];
  /** Tokens the matcher could only read as a compound of known parts. */
  compound: string[];
  /** Declared words the text does not contain, or that are not at the level. */
  teachesMissing: string[];
  teachesWrongLevel: string[];
  namesMissing: string[];
  /** Words a task asks for that are not cards. */
  taskUnknown: string[];
}

const L = (w: Word) => ALL_LEVELS.indexOf(w.level);

export function storyText(s: Story): string {
  return s.parts.flatMap((p) => [p.head ?? '', ...p.lines.map((l) => l.de)]).filter(Boolean).join('\n');
}

const bareTerm = (t: string) => t.replace(/^(der|die|das)\s+/i, '').toLowerCase();
/** *sich* in a headword stands for whichever reflexive the sentence needs:
 *  *Ich mache mir Sorgen* is `sich Sorgen machen`. */
const REFLEXIVE = new Set(['mich', 'dich', 'sich', 'uns', 'euch', 'mir', 'dir']);

/** A card that is a phrase (*Guten Morgen*, *kommen aus*, *Noch einmal, bitte.*) is
 *  never one token, so the matcher cannot return it. It counts as found when one
 *  sentence holds every word of it, each as written or as a form of that word, and
 *  any reflexive pronoun for *sich*. */
export function phraseFound(term: string, text: string): boolean {
  const words = term.replace(/\+\s*[ADG]\b/g, '').toLowerCase().split(/[\s,.!?;:…]+/).filter((x) => x && x !== '+');
  if (words.length < 2) return false;
  const flat = words.join('');
  for (const sentence of text.split(/(?<=[.!?…])\s+|\n/)) {
    const toks = appMatcher().annotate(sentence).filter((g) => g.isWord);
    if (toks.some((g) => g.word && g.word.term.replace(/\s+/g, '').toLowerCase() === flat)) return true;
    const ok = words.every((x) => toks.some((g) => g.text.toLowerCase() === x || (!!g.word && bareTerm(g.word.term) === x)
      || (x === 'sich' && REFLEXIVE.has(g.text.toLowerCase()))));
    if (ok) return true;
  }
  return false;
}

/** The cards at a chapter's own level that its text uses, by id, sorted: the input
 *  to `uses.ts`. A compound's head is not a use, and neither is a declared name. */
export function storyUses(s: Story): string[] {
  const declared = storyDeclared(s);
  const ids = new Set<string>();
  for (const g of appMatcher().annotate(storyText(s))) {
    if (!g.word || g.viaCompound || declared.has(g.text)) continue;
    if (g.word.level === s.level && g.word.kind === 'word') ids.add(g.word.id);
  }
  return [...ids].sort();
}

export function checkStory(s: Story): StoryReport {
  const text = storyText(s);
  const lv = ALL_LEVELS.indexOf(s.level);
  const names = storyNames(s);
  const declared = storyDeclared(s);
  const order = unitsFor(s.level).map((u) => u.id);
  const here = order.indexOf(s.unit);
  const teaches = new Set(s.teaches.map((t) => cardByTerm(t)?.id).filter(Boolean) as string[]);

  const byLevel = coverageOf(text, { stateOf: (w) => (L(w) <= lv ? 'known' : 'new'), names, declared });
  const byOrder = coverageOf(text, {
    stateOf: (w) => {
      if (L(w) < lv || teaches.has(w.id)) return 'known';
      if (L(w) > lv) return 'new';
      const home = homeUnitOf(w.id);
      return home && order.indexOf(home.id) <= here ? 'known' : 'new';
    },
    names,
    declared,
  });

  // A word that lives only inside an idiom the chapter teaches (*Flinte* in *die
  // Flinte ins Korn werfen*) is that idiom, and the idiom is a card: it is not a gap
  // (2026-11-28).
  const idiomWords = new Set(s.teaches.map((t) => cardByTerm(t))
    .filter((w): w is Word => !!w && /\s/.test(w.term) && phraseFound(w.term, text))
    .flatMap((w) => w.term.toLowerCase().split(/[\s,.!?;:…]+/)));
  const above = new Set<string>(), absent = new Set<string>(), compound = new Set<string>();
  for (const t of byLevel.tokens) {
    if (!t.counted) continue;
    if (t.state === 'new' && t.word) above.add(`${t.word.term} (${t.word.level})`);
    if (t.state === 'absent' && !idiomWords.has(t.text.toLowerCase())) absent.add(t.text);
    if (t.state === 'compound') compound.add(t.text);
  }

  // A declared word must be *read* as that card somewhere in the text, by the matcher
  // the reader uses: a substring is not evidence (*Rat* is in *Bahnhofsrat*).
  const segs = appMatcher().annotate(text);
  const found = new Set(segs.filter((g) => g.word && !g.viaCompound).map((g) => g.word!.id));
  const teachesMissing = s.teaches.filter((t) => {
    const w = cardByTerm(t);
    if (!w) return true;
    return !found.has(w.id) && !phraseFound(w.term, text);
  });
  const teachesWrongLevel = s.teaches.filter((t) => { const w = cardByTerm(t); return !!w && w.level !== s.level; });
  const namesMissing = s.names.filter((n) => !text.includes(n));
  const taskUnknown = s.task.use.filter((t) => !cardByTerm(t));

  return {
    unit: s.unit,
    words: text.split(/\s+/).filter(Boolean).length,
    counted: byLevel.counted,
    level: byLevel.counted ? byLevel.known / byLevel.counted : 1,
    taught: byOrder.counted ? byOrder.known / byOrder.counted : 1,
    above: [...above], absent: [...absent], compound: [...compound],
    teachesMissing, teachesWrongLevel, namesMissing, taskUnknown,
  };
}
