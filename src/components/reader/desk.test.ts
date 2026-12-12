// The reader laid flat (2026-12-11): the glossary beside a text. What it lists
// decides what a learner sees glossed, so the rule is tested, not the layout.
import { describe, it, expect } from 'vitest';
import type { Coverage, CoverageToken, TokenState } from '../../lib/coverage.ts';
import type { Word } from '../../types.ts';
import { glossary } from './Desk.tsx';

const word = (id: string): Word => ({
  id, term: id, en: `${id} (en)`, pos: 'noun', level: 'A1', gender: null, plural: null, ipa: null, def: null,
  syn: [], ant: [], ex: [], field: 'Test', kind: 'word',
});
const tok = (w: Word | null, state: TokenState | null, counted = true): CoverageToken =>
  ({ text: w?.id ?? '—', isWord: true, word: w, counted, state });
const cov = (...tokens: CoverageToken[]) => ({ tokens }) as unknown as Coverage;

describe('glossary', () => {
  const [a, b, c, d] = ['a', 'b', 'c', 'd'].map(word);

  it('lists the words the learner has not learned, once each, where they first appear', () => {
    const rows = glossary([
      cov(tok(a, 'known'), tok(b, 'new'), tok(null, null, false)),
      cov(tok(c, 'learning'), tok(b, 'new')),
    ]);
    expect(rows.map((r) => [r.word.id, r.p, r.t, r.learning, r.count])).toEqual([
      ['b', 0, 1, false, 2],
      ['c', 1, 0, true, 1],
    ]);
  });

  it('glosses no compound, no word outside the count, and nothing the corpus lacks', () => {
    const rows = glossary([cov(tok(d, 'compound'), tok(a, 'new', false), tok(null, 'absent'))]);
    expect(rows).toEqual([]);
  });

  it('skips a paragraph that has no reading yet', () => {
    expect(glossary([undefined, cov(tok(a, 'new'))]).map((r) => r.p)).toEqual([1]);
  });
});
