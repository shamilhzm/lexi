// The brief's words of the day (2026-12-12).
//
// Words taught before the reading, not after: knowing the handful of words a text
// turns on is what makes the rest of it guessable (pre-teaching, the oldest result
// in reading research). They are cards the learner has never studied, from this
// edition, ranked by *keyness*: how much more often a word occurs here than in
// German at large (recurrence here × the log of its frequency rank, the
// idf of a reference corpus). The text scanner's ranking, recurrence × commonness,
// is right for "what should I learn to read texts like this" and wrong here: in
// its first build it offered a beginner *sein, werden, sie, haben* as the words of
// a news day, which are the words of every day.
//
// So: only the parts of speech that carry a topic, none of the commonest forms
// (the feed and the course teach those anyway), and the ones within two levels of
// where the learner studies first, so an A2 learner is offered *die Regierung* and
// *der Ministerpräsident* before *die Legitimation*.
import { ALL_LEVELS, type CEFR } from '../../types.ts';
import type { Unlock } from '../coverage.ts';

/** What a text is about is said in nouns, verbs and adjectives. Pronouns,
 *  prepositions, conjunctions, particles, numbers and adverbs (*bereits*,
 *  *jedoch*) are on every page. */
const TOPICAL = new Set(['noun', 'verb', 'adjective']);

/** The commonest forms: *sein, haben, werden, sagen, das Jahr, gehen*. Ranked
 *  this high, a word is on every page and says nothing about this one. */
export const EVERY_PAGE = 200;

/** Unranked cards (461 of 11,765 on 2026-12-12) are the rarest the corpus has. */
const UNRANKED = 20_000;

/** Recurrence here × rarity in general. */
export function keyness(u: Unlock): number {
  return u.occurrences * Math.log((u.rank ?? UNRANKED) + Math.E);
}

export function wordsOfTheDay(unlocks: readonly Unlock[], level: CEFR, n = 6): Unlock[] {
  const at = ALL_LEVELS.indexOf(level);
  const near = (u: Unlock) => ALL_LEVELS.indexOf(u.word.level) <= at + 2;
  const keys = unlocks
    .filter((u) => TOPICAL.has(u.word.pos) && (u.rank === null || u.rank > EVERY_PAGE))
    .sort((a, b) => keyness(b) - keyness(a) || a.word.term.localeCompare(b.word.term));
  return [...keys.filter(near), ...keys.filter((u) => !near(u))].slice(0, n);
}
