// The search box, as somebody on an English keyboard uses it.
import { describe, it, expect } from 'vitest';
import { registerWords } from '../data/index.ts';
import { search, fold, foldDigraph } from './search.ts';
import { undigraph } from './lexicon.ts';
import type { Word } from '../types.ts';

const word = (id: string, term: string, en: string, extra: Partial<Word> = {}): Word => ({
  id, term, en, pos: 'noun', level: 'B1', gender: null, plural: null,
  ipa: null, def: null, syn: [], ant: [], ex: [], field: 'Test', kind: 'word', ...extra,
});

registerWords([
  word('t:limit', 'die Geschwindigkeitsbeschränkung', 'speed limit', { gender: 'die' }),
  word('t:uebung', 'die Übung', 'exercise', { gender: 'die' }),
  word('t:feuer', 'das Feuer', 'fire', { gender: 'das' }),
  word('t:haus', 'das Haus', 'house', { gender: 'das' }),
  word('t:autohaus', 'das Autohaus', 'car dealership', { gender: 'das' }),
  word('t:schoen', 'schön', 'beautiful', { pos: 'adjective' }),
  word('t:club', 'der Club', 'club, association', { gender: 'der' }),
  word('t:disco', 'die Disco', 'disco, nightclub', { gender: 'die' }),
  word('t:selbst', 'selbstständig', 'independent, self-employed', { pos: 'adjective' }),
  word('t:co2', 'der CO2-Ausstoß', 'CO2 emissions', { gender: 'der' }),
]);

const first = (q: string) => search(q)[0]?.id;

describe('search — umlauts, however they are typed', () => {
  it('with the umlaut', () => expect(first('Geschwindigkeitsbeschränkung')).toBe('t:limit'));
  it('with the umlaut dropped', () => expect(first('Geschwindigkeitsbeschrankung')).toBe('t:limit'));
  it('with the umlaut written out, as the owner’s class lists do', () => {
    expect(first('Geschwindigkeitsbeschraenkung')).toBe('t:limit');
    expect(first('Uebung')).toBe('t:uebung');
    expect(first('schoen')).toBe('t:schoen');
  });
  it('half-typed, written out', () => expect(first('Geschwindigkeitsbeschrae')).toBe('t:limit'));
  it('a real ue is still itself', () => expect(first('Feuer')).toBe('t:feuer'));
  it('the base word still beats its compounds', () => expect(first('haus')).toBe('t:haus'));
});

// The 2026-12-25 merges took the second card away, and the word went out of search with it.
describe('search — a card’s other accepted spelling', () => {
  it('finds the card that stayed', () => {
    expect(first('Klub')).toBe('t:club');
    expect(first('Disko')).toBe('t:disco');
    expect(first('selbständig')).toBe('t:selbst');
    expect(first('selbstandig')).toBe('t:selbst');
    expect(first('CO₂')).toBe('t:co2');
  });
});

describe('the two folds', () => {
  it('agree on everything but the umlaut', () => {
    expect(fold('Straße')).toBe(foldDigraph('Straße'));
    expect(fold('Übung')).toBe('ubung');
    // The quick path for plain letters must not keep what the Unicode passes drop.
    expect(['a^b`c', 'Woh\u00adnung', 'Ma\u0308dchen', 'Café', 'CO₂', 'ẞ'].map(fold)).toEqual(['abc', 'wohnung', 'madchen', 'cafe', 'co2', 'ss']);
    expect(foldDigraph('Übung')).toBe('uebung');
  });
});

describe('undigraph — the dictionary’s last retry', () => {
  it('restores each umlaut and keeps the capital', () => {
    expect(undigraph('Geschwindigkeitsbeschraenkung')).toBe('Geschwindigkeitsbeschränkung');
    expect(undigraph('Uebung')).toBe('Übung');
    expect(undigraph('Oel')).toBe('Öl');
  });
  it('leaves a word with no digraph alone', () => expect(undigraph('Haus')).toBe('Haus'));
});
