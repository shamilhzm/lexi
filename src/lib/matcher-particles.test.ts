import { describe, it, expect } from 'vitest';
import { buildMatcher } from './matcher.ts';
import type { Word } from '../types.ts';

const w = (term: string, pos: Word['pos'], over: Partial<Word> = {}): Word => ({
  id: term, term, en: '', pos, level: 'A1', gender: null, plural: null,
  ipa: null, def: null, syn: [], ant: [], ex: [], field: 'Test', kind: 'word', ...over,
});
const verbs = ['anfangen', 'angleichen', 'ausbessern', 'ausfallen', 'arbeiten', 'gehen', 'ausgehen', 'kommen', 'halten', 'festhalten', 'machen', 'spielen', 'leeren', 'ausleeren', 'ausarbeiten', 'gutmachen', 'anspielen'];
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

describe('a circumposition or a fixed phrase closes its clause, and no particle does', () => {
  it('reads von zu Hause aus as the place, not as ausarbeiten', () => {
    const s = 'Ich arbeite von zu Hause aus.';
    expect(read(s, 'arbeite')).toBe('arbeiten');
    expect(read(s, 'aus')).not.toBe('ausarbeiten');
  });
  it('knows ausarbeiten takes no von, whatever stands between it and aus', () => {
    expect(read('Ich arbeite gern mobil vom Laptop aus.', 'arbeite')).toBe('arbeiten');
    expect(read('Er arbeitet den Plan aus.', 'arbeitet')).toBe('ausarbeiten');
    expect(read('Er arbeitet den Plan von Grund auf aus.', 'arbeitet')).toBe('ausarbeiten');
  });
  it('reads von Anfang an as from the start, not as anspielen', () => {
    const s = 'Der Neuzugang spielte von Anfang an.';
    expect(read(s, 'spielte')).toBe('spielen');
  });
  it('keeps von ... aus for the verb that takes it', () => {
    expect(read('Ich gehe von einem Erfolg aus.', 'gehe')).toBe('ausgehen');
    expect(read('Alle Gewalt geht vom Volke aus.', 'geht')).toBe('ausgehen');
  });
  it('reads mach’s gut as a farewell, and gutmachen only beside wieder', () => {
    expect(read('Mach’s gut!', 'Mach')).toBe('machen');
    expect(read('Mach’s gut!', 'gut')).toBe('gut');
    expect(read('Die Kräuter machen die Soße richtig gut.', 'machen')).toBe('machen');
    expect(read('Er macht den Schaden wieder gut.', 'macht')).toBe('gutmachen');
  });
});

describe('a strong verb splits by its attested table (2026-12-25)', () => {
  const v = (term: string) => ({
    id: term, term, en: '', pos: 'verb', level: 'B2', gender: null, plural: null, ipa: null, def: null,
    syn: [], ant: [], ex: [], field: 'Test', kind: 'word',
  }) as Word;
  const m = buildMatcher([v('zurückweisen'), v('hinweisen auf + A'), v('übersetzen')], {
    zurückweisen: ['zurückgewiesen', 'zurückwies', 'zurückweisend', 'zurückzuweisen'],
    'hinweisen auf + A': ['hingewiesen', 'hinwies', 'hinzuweisen'],
    übersetzen: ['übersetzte', 'übersetzt'],
  });
  const at = (s: string, t: string) => m.annotate(s).find((x) => x.text === t)?.word?.term ?? null;
  it('reads the stem only where the particle lands', () => {
    expect(at('Der Richter wies die Klage zurück.', 'wies')).toBe('zurückweisen');
    expect(at('Er wies mir den Weg.', 'wies')).toBeNull();
    expect(at('Das Schild wies auf die Gefahr hin.', 'wies')).toBe('hinweisen auf + A');
  });
  it('never splits a verb whose table has no infixed zu', () => {
    expect(at('Er setzte über.', 'setzte')).toBeNull();
  });
});
