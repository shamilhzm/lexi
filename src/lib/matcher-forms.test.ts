import { describe, it, expect } from 'vitest';
import { buildMatcher } from './matcher.ts';
import type { Word } from '../types.ts';

const w = (term: string, pos: Word['pos'], over: Partial<Word> = {}): Word => ({
  id: term, term, en: '', pos, level: 'A1', gender: null, plural: null,
  ipa: null, def: null, syn: [], ant: [], ex: [], field: 'Test', kind: 'word', ...over,
});
const read = (m: ReturnType<typeof buildMatcher>, sentence: string, token: string) =>
  m.annotate(sentence).find((s) => s.isWord && s.text === token)?.word?.term ?? null;

describe('mehrere takes its cases', () => {
  const m = buildMatcher([w('mehrere', 'pronoun')]);
  it('reads every declined form as the card', () => {
    for (const f of ['mehreren', 'mehrerer', 'mehrerem', 'mehreres']) {
      expect(read(m, `Er sprach mit ${f}.`, f)).toBe('mehrere');
    }
  });
});
