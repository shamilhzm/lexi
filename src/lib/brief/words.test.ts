import { describe, it, expect } from 'vitest';
import { wordsOfTheDay, keyness, EVERY_PAGE } from './words.ts';
import type { Unlock } from '../coverage.ts';
import type { CEFR, Word } from '../../types.ts';

// Synthetic unlocks shaped like one news day: the auxiliaries and pronouns recur
// most, the topic's nouns less often but far above their rate in German at large.
const u = (term: string, pos: string, level: CEFR, occurrences: number, rank: number | null): Unlock => ({
  word: { id: `voc:${level}:${term}`, term, pos, level } as Word,
  occurrences, rank, score: 0,
});

const DAY = [
  u('sein', 'verb', 'A1', 20, 4),
  u('werden', 'verb', 'A1', 12, 39),
  u('sie', 'pronoun', 'A1', 9, 2),
  u('haben', 'verb', 'A1', 6, 36),
  u('bereits', 'adverb', 'A2', 7, 600),
  u('das Kabinett', 'noun', 'B2', 11, 4491),
  u('der Ministerpräsident', 'noun', 'B2', 11, 1414),
  u('der Landtag', 'noun', 'B1', 4, 4123),
  u('die Regierung', 'noun', 'A2', 5, 361),
  u('die Legitimation', 'noun', 'C1', 3, null),
];
const terms = (xs: Unlock[]) => xs.map((x) => x.word.term);

describe('wordsOfTheDay', () => {
  it('never offers the words of every page, however often they recur', () => {
    const got = terms(wordsOfTheDay(DAY, 'A1', 10));
    for (const t of ['sein', 'werden', 'sie', 'haben', 'bereits']) expect(got).not.toContain(t);
  });

  it('puts the topic first: rarer in German at large beats more frequent here', () => {
    expect(keyness(DAY[5])).toBeGreaterThan(keyness(DAY[0]));
    expect(terms(wordsOfTheDay(DAY, 'C1', 2))).toEqual(['das Kabinett', 'der Ministerpräsident']);
  });

  it('offers what is within two levels first, then the rest', () => {
    // An A1 learner: A1–B1 before B2 and C1.
    expect(terms(wordsOfTheDay(DAY, 'A1', 5)))
      .toEqual(['der Landtag', 'die Regierung', 'das Kabinett', 'der Ministerpräsident', 'die Legitimation']);
    // An A2 learner reaches B2, so the day's two key nouns lead, and C1 waits.
    expect(terms(wordsOfTheDay(DAY, 'A2', 5)).at(-1)).toBe('die Legitimation');
  });

  it('keeps a word just past the commonest forms', () => {
    const edge = [u('der Politiker', 'noun', 'A2', 3, EVERY_PAGE + 1), u('gehen', 'verb', 'A1', 3, EVERY_PAGE)];
    expect(terms(wordsOfTheDay(edge, 'A1'))).toEqual(['der Politiker']);
  });

  it('returns at most n', () => {
    expect(wordsOfTheDay(DAY, 'C2', 3)).toHaveLength(3);
  });
});
