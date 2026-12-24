import { describe, it, expect } from 'vitest';
import { buildMatcher } from './matcher.ts';
import type { Word } from '../types.ts';

const w = (term: string, pos: Word['pos'], over: Partial<Word> = {}): Word => ({
  id: term, term, en: '', pos, level: 'A1', gender: null, plural: null,
  ipa: null, def: null, syn: [], ant: [], ex: [], field: 'Test', kind: 'word', ...over,
});
const verbs = ['anfangen', 'angleichen', 'ausbessern', 'ausfallen', 'arbeiten', 'gehen', 'ausgehen', 'kommen', 'halten', 'festhalten', 'machen', 'spielen', 'leeren', 'ausleeren'];
const corpus: Word[] = [
  ...verbs.map((t) => w(t, 'verb')),
  w('gleich', 'adjective'), w('gut', 'adjective'), w('leer', 'adjective'),
  w('fest', 'adjective'), w('halt', 'particle' as Word['pos']),
];
const m = buildMatcher(corpus);
const read = (sentence: string, token: string) =>
  m.annotate(sentence).find((s) => s.isWord && s.text === token)?.word?.term ?? null;

describe('a particle goes to the clause’s verb, not to an adverb spelled like a stem', () => {
  it('leaves the particle to the finite verb', () => {
    const s = 'Der Film fängt gleich an.';
    expect(read(s, 'fängt')).toBe('anfangen');
    expect(read(s, 'gleich')).toBe('gleich');
    expect(read(s, 'an')).toBe('anfangen');
  });
  it('does so for a comparative too', () => {
    const s = 'Das Ergebnis fiel besser aus.';
    expect(read(s, 'fiel')).toBe('ausfallen');
    expect(read(s, 'besser')).toBe('gut');
    expect(read(s, 'aus')).toBe('ausfallen');
  });
  it('does so when the adverb opens the sentence, before the verb', () => {
    expect(read('Gleich fängt der Film an.', 'Gleich')).toBe('gleich');
  });
  it('still reads the adjective-spelled stem where it is the only verb', () => {
    expect(read('Wir gleichen die Löhne an.', 'gleichen')).toBe('angleichen');
    expect(read('Gleich die Löhne an!', 'Gleich')).toBe('angleichen');
    expect(read('Ich leere den Eimer aus.', 'leere')).toBe('ausleeren');
  });
  it('keeps the stem where the other verb cannot take that particle', () => {
    const s = 'Brüderlein komm halt dich fest.';
    expect(read(s, 'halt')).toBe('festhalten');
    expect(read(s, 'fest')).toBe('festhalten');
  });
  it('looks no further than the conjunction that joins two verbs', () => {
    expect(read('Ich gehe in den Keller und leere den Eimer aus.', 'leere')).toBe('ausleeren');
  });
});
