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

describe('a bare adjective at a capital after a determiner is a noun', () => {
  const m = buildMatcher([
    w('elend', 'adjective'), w('reich', 'adjective'), w('gut', 'adjective'), w('hoch', 'adjective'),
    w('rot', 'adjective'), w('deutsch', 'adjective'), w('neu', 'adjective'), w('alt', 'adjective'),
    w('zweite', 'adjective'), w('unsagbar', 'adjective'),
  ]);
  it('reads nothing where no noun is carded, rather than the adjective', () => {
    expect(read(m, 'Das Elend ist groß.', 'Elend')).toBeNull();
    expect(read(m, 'Unter ihm wuchs das Reich.', 'Reich')).toBeNull();
    expect(read(m, 'Freiheit ist ein hohes Gut.', 'Gut')).toBeNull();
    expect(read(m, 'Sie haben unsagbares Elend erlebt.', 'Elend')).toBeNull();
  });
  it('keeps the adjective where the capital is a nominalised form of it', () => {
    expect(read(m, 'Ich habe etwas Neues.', 'Neues')).toBe('neu');
    expect(read(m, 'Das ist der Alte.', 'Alte')).toBe('alt');
    expect(read(m, 'Das Rot ist zu hell.', 'Rot')).toBe('rot');
    expect(read(m, 'Sein Deutsch ist gut.', 'Deutsch')).toBe('deutsch');
    expect(read(m, 'Die Kluft zwischen Arm und Reich wächst.', 'Reich')).toBe('reich');
    expect(read(m, 'Der Zweite Weltkrieg endete.', 'Zweite')).toBe('zweite');
    expect(read(m, 'Das Elend ist groß.', 'groß')).toBeNull();
    expect(read(m, 'Er lebt elend.', 'elend')).toBe('elend');
  });
});

describe('leeren beside leer, kühlen beside kühl', () => {
  const m = buildMatcher([
    w('leeren', 'verb'), w('leer', 'adjective'), w('kühlen', 'verb'), w('kühl', 'adjective'),
    w('die Leere', 'noun', { gender: 'die' }),
  ]);
  it('reads the verb where it is one and the adjective before its noun', () => {
    expect(read(m, 'Ich leere den Briefkasten.', 'leere')).toBe('leeren');
    expect(read(m, 'Wir kühlen das Bier.', 'kühlen')).toBe('kühlen');
    expect(read(m, 'Eine leere Flasche steht da.', 'leere')).toBe('leer');
    expect(read(m, 'Das kühle Bier schmeckt.', 'kühle')).toBe('kühl');
  });
  it('does so at the start of a sentence too', () => {
    expect(read(m, 'Leere Flaschen stehen da.', 'Leere')).toBe('leer');
    expect(read(m, 'Kühle Getränke stehen bereit.', 'Kühle')).toBe('kühl');
    expect(read(m, 'Kühle das Knie mit Eis.', 'Kühle')).toBe('kühlen');
    expect(read(m, 'Leeren Sie den Papierkorb.', 'Leeren')).toBe('leeren');
  });
});

describe('the linking -er does not eat the head’s own Er-', () => {
  const m = buildMatcher([
    w('der Schaden', 'noun', { gender: 'der', plural: 'die Schäden' }),
    w('der Satz', 'noun', { gender: 'der', plural: 'die Sätze' }),
    w('der Ersatz', 'noun', { gender: 'der', plural: 'nur Singular' }),
    w('das Kind', 'noun', { gender: 'das', plural: 'die Kinder' }),
    w('das Zimmer', 'noun', { gender: 'das', plural: 'die Zimmer' }),
    w('der Sohn', 'noun', { gender: 'der', plural: 'die Söhne' }),
    w('schwieg', 'adjective'),
  ]);
  it('heads Schadenersatz with Ersatz', () => {
    expect(read(m, 'Schadenersatz', 'Schadenersatz')).toBe('der Ersatz');
  });
  it('keeps the plural -er, and an -er that opens no other noun', () => {
    expect(read(m, 'Kinderzimmer', 'Kinderzimmer')).toBe('das Zimmer');
    expect(read(m, 'Schwiegersohn', 'Schwiegersohn')).toBe('der Sohn');
  });
});

describe('a longer head beats a short one that leaves no word before it', () => {
  const n = (term: string, plural: string) => w(term, 'noun', { gender: term.slice(0, 3) as Word['gender'], plural });
  const m = buildMatcher([
    n('die Jagd', 'die Jagden'), n('das Flugzeug', 'die Flugzeuge'), n('der Flug', 'die Flüge'), n('das Zeug', 'die Zeuge'),
    n('der Versuch', 'die Versuche'), n('das Tier', 'die Tiere'), n('der Stier', 'die Stiere'),
    n('der Wandel', 'nur Singular'), n('die Wand', 'die Wände'), n('der Stern', 'die Sterne'), n('die Elster', 'die Elstern'),
  ]);
  it('heads Jagdflugzeug with Flugzeug', () => {
    expect(read(m, 'Jagdflugzeug', 'Jagdflugzeug')).toBe('das Flugzeug');
  });
  it('never takes the linking letter into the head', () => {
    expect(read(m, 'Versuchstier', 'Versuchstier')).toBe('das Tier');
  });
  it('keeps the short head after a first word that is a card', () => {
    expect(read(m, 'Wandelstern', 'Wandelstern')).toBe('der Stern');
  });
});

describe('a card’s other accepted spelling reads as the card', () => {
  const m = buildMatcher([
    w('selbstständig', 'adjective'), w('der Club', 'noun', { gender: 'der', plural: 'die Clubs' }),
    w('die Disco', 'noun', { gender: 'die', plural: 'die Discos' }), w('der Whisky', 'noun', { gender: 'der', plural: 'die Whiskys' }),
  ]);
  it('in the singular, the plural and inflected', () => {
    expect(read(m, 'Der Klub ist neu.', 'Klub')).toBe('der Club');
    expect(read(m, 'Zwei Klubs haben gewonnen.', 'Klubs')).toBe('der Club');
    expect(read(m, 'Wir gehen in die Disko.', 'Disko')).toBe('die Disco');
    expect(read(m, 'Er trinkt einen Whiskey.', 'Whiskey')).toBe('der Whisky');
    expect(read(m, 'Sie ist eine selbständige Frau.', 'selbständige')).toBe('selbstständig');
  });
});

describe('a sentence that opens on an imperative, a name, or a town (2026-12-25)', () => {
  const m = buildMatcher([
    w('leeren', 'verb'), w('leer', 'adjective'), w('die Leere', 'noun', { gender: 'die' }),
    w('sichern', 'verb'), w('sicher', 'adjective'), w('klein', 'adjective'), w('marine', 'adjective'),
    w('dort', 'adverb'), w('der Mund', 'noun', { gender: 'der' }), w('die Post', 'noun', { gender: 'die' }),
    w('die Sendung', 'noun', { gender: 'die' }), w('die Endung', 'noun', { gender: 'die' }),
    w('der Versuch', 'noun', { gender: 'der' }), w('das Tier', 'noun', { gender: 'das' }), w('der Stier', 'noun', { gender: 'der' }),
  ]);
  it('an object after the first word makes it the verb', () => {
    expect(read(m, 'Leere den Eimer!', 'Leere')).toBe('leeren');
    expect(read(m, 'Leer mal den Eimer.', 'Leer')).toBe('leeren');
    expect(read(m, 'Leere, die niemand füllt.', 'Leere')).toBe('die Leere');
    expect(read(m, 'Sicher das Beste ist der Garten.', 'Sicher')).toBe('sicher');
  });
  it('an adjective after Frau or Herr is a surname', () => {
    expect(read(m, 'Heute kommt Frau Klein.', 'Klein')).toBe(null);
    expect(read(m, 'Klein ist er nicht.', 'Klein')).toBe('klein');
  });
  it('die Marine is the navy, das Marine the colour', () => {
    expect(read(m, 'Er dient bei der Marine.', 'Marine')).toBe(null);
    expect(read(m, 'Ich mag das Marine.', 'Marine')).toBe('marine');
  });
  it('a town is not the noun its last letters spell', () => {
    expect(read(m, 'Er wohnt in Dortmund.', 'Dortmund')).toBe(null);
    expect(read(m, 'Dortmunds Hafen', 'Dortmunds')).toBe(null);
  });
  it('Post takes no linking -s, Versuch does', () => {
    expect(read(m, 'Die Postsendung ist da.', 'Postsendung')).toBe('die Sendung');
    expect(read(m, 'Das Versuchstier lebt.', 'Versuchstier')).toBe('das Tier');
  });
});
