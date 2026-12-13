import { describe, it, expect } from 'vitest';
import { buildMatcher, isCardinal, isNeutralWord, pluralForm } from './matcher.ts';
import type { Word } from '../types.ts';

const w = (over: Partial<Word>): Word => ({
  id: 'x', term: '', en: '', pos: 'noun', level: 'A1', gender: null, plural: null,
  ipa: null, def: null, syn: [], ant: [], ex: [], field: 'Test', kind: 'word', ...over,
});

const corpus: Word[] = [
  w({ id: 'v:tisch', term: 'der Tisch', pos: 'noun', gender: 'der', plural: 'die Tische' }),
  w({ id: 'v:gehen', term: 'gehen', pos: 'verb' }),
  w({ id: 'v:schnell', term: 'schnell', pos: 'adjective' }),
];
const m = buildMatcher(corpus);
const matched = (surface: string) => m.annotate(surface)[0]?.word?.term ?? null;

describe('buildMatcher — annotate', () => {
  it('matches an article-stripped headword', () => {
    expect(matched('Tisch')).toBe('der Tisch');
  });
  it('matches a plural to its lemma', () => {
    expect(matched('Tische')).toBe('der Tisch');
  });
  it('matches a dative-plural -n to the noun', () => {
    expect(matched('Tischen')).toBe('der Tisch');
  });
  it('matches a conjugated verb form to the infinitive', () => {
    expect(matched('ging')).toBe('gehen');   // Präteritum of gehen
    expect(matched('gegangen')).toBe('gehen'); // Partizip II
  });
  it('matches an inflected adjective by de-inflection', () => {
    expect(matched('schnelle')).toBe('schnell');
  });
  it('returns null for an unknown surface form', () => {
    expect(matched('xyzzy')).toBe(null);
  });
});

// The three defect classes the 2026-08-05 quality pass found, each of which made
// the matcher disagree with the corpus's own example sentences — and, since the
// comprehension meter is built on this, would have made its headline number wrong.
describe('buildMatcher — verbs in real sentences', () => {
  const c: Word[] = [
    w({ id: 'v:anrufen', term: 'anrufen', pos: 'verb' }),
    w({ id: 'v:rufen', term: 'rufen', pos: 'verb' }),
    w({ id: 'v:ruf', term: 'der Ruf', pos: 'noun', gender: 'der', plural: 'die Rufe' }),
    w({ id: 'v:geben', term: 'geben', pos: 'verb' }),
    w({ id: 'v:wissen', term: 'wissen', pos: 'verb' }),
    w({ id: 'v:weiss', term: 'weiß', pos: 'adjective' }),
    w({ id: 'v:sichern', term: 'sichern', pos: 'verb' }),
    w({ id: 'v:sicher', term: 'sicher', pos: 'adjective' }),
  ];
  const mm = buildMatcher(c);
  /** The card a given token resolves to, in the context of a whole sentence. */
  const inSentence = (sentence: string, token: string) =>
    mm.annotate(sentence).find((s) => s.isWord && s.text.toLowerCase() === token.toLowerCase())?.word?.term ?? null;

  it('reassembles a separable verb when the particle lands later in the clause', () => {
    // `conjugate` emits "rufe an" — a two-token string single-token lookup could
    // never reach, so every separable verb used to miss outright.
    expect(inSentence('Ich rufe dich später an.', 'rufe')).toBe('anrufen');
  });

  it('does not claim the separable verb when the particle is absent', () => {
    // Without "an" this is the simplex verb, and must stay so.
    expect(inSentence('Ich rufe laut.', 'rufe')).toBe('rufen');
  });

  it('does not reach across a sentence boundary for the particle', () => {
    expect(inSentence('Ich rufe laut. Fang an!', 'rufe')).toBe('rufen');
  });

  it('does not read punctuation inside a number as the end of a clause', () => {
    // «Er kommt um 10:30 Uhr an» was *umkommen*, to die: the colon in the time
    // closed the clause, so *um* sat at its end and looked like the particle.
    const t: Word[] = [
      w({ id: 'v:ankommen', term: 'ankommen', pos: 'verb' }),
      w({ id: 'v:umkommen', term: 'umkommen', pos: 'verb' }),
      w({ id: 'v:kommen', term: 'kommen', pos: 'verb' }),
    ];
    const tm = buildMatcher(t);
    const read = (s: string) => tm.annotate(s).find((x) => x.isWord && x.text === 'kommt')?.word?.term;
    expect(read('Er kommt um 10:30 Uhr in Berlin an.')).toBe('ankommen');
    expect(read('Er kommt um 9.15 Uhr in Berlin an.')).toBe('ankommen');
    expect(read('Er kommt um 10 Uhr an.')).toBe('ankommen');
  });

  it('lets the capital decide between a noun and another word spelled the same (2026-11-28)', () => {
    // `index` is first-wins across classes: *Ich war gerade beim Arzt* was
    // *die Gerade*, a straight line, and *Klick auf den Link* the adjective *link*.
    // German capitalises every noun and nothing else mid-sentence.
    const t: Word[] = [
      w({ id: 'n:gerade', term: 'die Gerade', pos: 'noun', gender: 'die' }),
      w({ id: 'adv:gerade', term: 'gerade', pos: 'adverb' }),
      w({ id: 'n:los', term: 'das Los', pos: 'noun', gender: 'das' }),
      w({ id: 'adv:los', term: 'los', pos: 'adverb' }),
      w({ id: 'adj:link', term: 'link', pos: 'adjective' }),
      w({ id: 'n:link', term: 'der Link', pos: 'noun', gender: 'der' }),
      w({ id: 'adv:mal', term: 'mal', pos: 'adverb' }),
      w({ id: 'n:mal', term: 'das Mal', pos: 'noun', gender: 'das' }),
    ];
    const tm = buildMatcher(t);
    const read = (s: string, tok: string) => tm.annotate(s).find((x) => x.isWord && x.text === tok)?.word?.id;
    expect(read('Ich war gerade beim Arzt.', 'gerade')).toBe('adv:gerade');
    expect(read('Was ist denn los?', 'los')).toBe('adv:los');
    expect(read('Klick bitte auf den Link.', 'Link')).toBe('n:link');
    expect(read('Wir haben uns das erste Mal gesehen.', 'Mal')).toBe('n:mal');
    expect(read('Komm mal her.', 'mal')).toBe('adv:mal');
    // A sentence's first word is capitalised whatever it is, so it proves nothing.
    expect(read('Gerade ist die Linie.', 'Gerade')).toBe('n:gerade');
  });

  it('reads an adjective in -er or -el that dropped its e, and a superlative in -est- (2026-11-28)', () => {
    const t: Word[] = [
      w({ id: 'adj:teuer', term: 'teuer', pos: 'adjective' }),
      w({ id: 'adj:dunkel', term: 'dunkel', pos: 'adjective' }),
      w({ id: 'adj:alt', term: 'alt', pos: 'adjective' }),
      w({ id: 'adj:bekannt', term: 'bekannt', pos: 'adjective' }),
    ];
    const tm = buildMatcher(t);
    const read = (s: string, tok: string) => tm.annotate(s).find((x) => x.isWord && x.text === tok)?.word?.id;
    expect(read('Das sind teure Schuhe.', 'teure')).toBe('adj:teuer');
    expect(read('In dem dunklen Zimmer war es still.', 'dunklen')).toBe('adj:dunkel');
    expect(read('Ihr ältester Sohn wird bald zwanzig.', 'ältester')).toBe('adj:alt');
    expect(read('Das ist die bekannteste Straße.', 'bekannteste')).toBe('adj:bekannt');
  });

  it('reads wegen as the preposition, and stops an article at a preposition (2026-11-28)', () => {
    // *wegen + G* had no plain *wegen* card, so every *wegen* was the dative plural
    // of *der Weg*; and in *das Jahr in Zahlen* the `das` of *Jahr* sent *Zahlen*
    // to the verb, as if it were a nominalised infinitive.
    const t: Word[] = [
      w({ id: 'n:weg', term: 'der Weg', pos: 'noun', gender: 'der', plural: 'die Wege' }),
      w({ id: 'p:wegen', term: 'wegen + G', pos: 'preposition' }),
      w({ id: 'v:zahlen', term: 'zahlen', pos: 'verb' }),
      w({ id: 'n:zahl', term: 'die Zahl', pos: 'noun', gender: 'die', plural: 'die Zahlen' }),
      w({ id: 'n:jahr', term: 'das Jahr', pos: 'noun', gender: 'das', plural: 'die Jahre' }),
    ];
    const tm = buildMatcher(t);
    const read = (s: string, tok: string) => tm.annotate(s).find((x) => x.isWord && x.text === tok)?.word?.id;
    expect(read('Wir bleiben wegen des Regens zu Hause.', 'wegen')).toBe('p:wegen');
    expect(read('Wegen des Regens bleiben wir zu Hause.', 'Wegen')).toBe('p:wegen');
    expect(read('Auf allen Wegen lag Schnee.', 'Wegen')).toBe('n:weg');
    expect(read('Das Jahr in Zahlen.', 'Zahlen')).toBe('n:zahl');
    expect(read('Wir müssen die Miete zahlen.', 'zahlen')).toBe('v:zahlen');
  });

  it('resolves the zu-infinitive of a separable verb', () => {
    expect(inSentence('Ich habe versucht, dich anzurufen.', 'anzurufen')).toBe('anrufen');
  });

  it('resolves an imperative', () => {
    // Imperatives are not in the conjugator's output at all.
    expect(inSentence('Gib mir das Buch.', 'Gib')).toBe('geben');
  });

  it('prefers the verb over a noun plural for a lowercase token', () => {
    // `die Rufe` is indexed before any verb form, so first-wins gave the noun.
    // German capitalises nouns, which is the tie-breaker.
    expect(inSentence('Ich rufe dich an.', 'rufe')).toBe('anrufen');
    expect(inSentence('Die Rufe waren laut.', 'Rufe')).toBe('der Ruf');
  });

  it('reads a verb-second homograph as the verb, and only there', () => {
    // *weiß* is both the colour and `wissen`'s 1st/3rd singular.
    expect(inSentence('Ich weiß es nicht.', 'weiß')).toBe('wissen');
    expect(inSentence('Die weiße Wand.', 'weiße')).toBe('weiß');
  });

  it('does not treat a predicate adjective as a verb just because a pronoun precedes it', () => {
    // The regression that made the position check necessary: in "Hier ist es
    // sicher" the pronoun is third and the adjective fourth, so this is not the
    // verb-second pattern and `sicher` must stay the adjective, not `sichern`.
    expect(inSentence('Hier ist es sicher.', 'sicher')).toBe('sicher');
  });
});

describe('buildMatcher — heuristics', () => {
  it('isNeutralWord flags function words, not content words', () => {
    expect(m.isNeutralWord('und')).toBe(true);
    expect(m.isNeutralWord('der')).toBe(true);
    expect(m.isNeutralWord('Tisch')).toBe(false);
  });
  it('isLikelyEntity flags 2+ capitals (acronyms/compounds), not common nouns', () => {
    expect(m.isLikelyEntity('EU')).toBe(true);
    expect(m.isLikelyEntity('Sachsen-Anhalt')).toBe(true);
    expect(m.isLikelyEntity('Tisch')).toBe(false);
  });
});

// ---- the 2026-08-11 denominator pass ---------------------------------------
// Measured over the telc B1 paper: 7.8% of content tokens were being counted
// against the learner for reasons that had nothing to do with vocabulary. The
// meter's whole claim is an honest number, so each of these is pinned.

describe('the coverage denominator', () => {
  it('does not count indefinite pronouns and quantifiers as vocabulary', () => {
    for (const t of ['etwas', 'alles', 'nichts', 'jeder', 'jeden', 'jemand', 'andere',
      'einige', 'solche', 'mehr', 'viele', 'beide', 'welche', 'dieser']) {
      expect(isNeutralWord(t), t).toBe(true);
    }
  });

  it('does not count inflected possessives — the bug was that only some were listed', () => {
    // `ihre` was in the set from the start and `ihren`/`ihrem`/`ihrer` were not,
    // so one word counted as known in one case and unknown in three.
    for (const t of ['ihre', 'ihren', 'ihrem', 'ihrer', 'ihres',
      'seinen', 'seinem', 'unsere', 'unserer', 'meinen', 'euren']) {
      expect(isNeutralWord(t), t).toBe(true);
    }
  });

  it('does not count spelled-out cardinals, which are an infinite set', () => {
    for (const t of ['fünfzehn', 'achtzig', 'zwanzig', 'einundzwanzig', 'zweihundert', 'dreitausend']) {
      expect(isCardinal(t), t).toBe(true);
      expect(isNeutralWord(t), t).toBe(true);
    }
  });

  it('still counts real vocabulary that merely looks numeric or grammatical', () => {
    for (const t of ['einladen', 'undicht', 'Zeitung', 'Meinung', 'Sechser']) {
      expect(isCardinal(t), t).toBe(false);
    }
    // `ein` and `und` are parts of every compound number and words in their own
    // right; a bare one must never be read as a numeral.
    expect(isCardinal('ein')).toBe(false);
    expect(isCardinal('und')).toBe(false);
  });
});

describe('inflections that were silently missing', () => {
  const big: Word[] = [
    w({ id: 'v:lehrer', term: 'der Lehrer', pos: 'noun', gender: 'der', plural: 'die Lehrer' }),
    w({ id: 'v:kunde', term: 'der Kunde', pos: 'noun', gender: 'der', plural: 'die Kunden' }),
    w({ id: 'v:arzt', term: 'der Arzt', pos: 'noun', gender: 'der', plural: 'die Ärzte' }),
    w({ id: 'v:kurs', term: 'der Kurs', pos: 'noun', gender: 'der', plural: 'die Kurse' }),
    w({ id: 'v:haus', term: 'das Haus', pos: 'noun', gender: 'das', plural: 'die Häuser' }),
    w({ id: 'v:montag', term: 'der Montag', pos: 'noun', gender: 'der', plural: null }),
    w({ id: 'v:fest', term: 'das Fest', pos: 'noun', gender: 'das', plural: 'die Feste' }),
    w({ id: 'v:lesen', term: 'lesen', pos: 'verb' }),
  ];
  const mm = buildMatcher(big);
  const hit = (s: string) => mm.annotate(s)[0]?.word?.term ?? null;

  it('derives the feminine -in and -innen from the masculine card', () => {
    expect(hit('Lehrerin')).toBe('der Lehrer');
    expect(hit('Lehrerinnen')).toBe('der Lehrer');
    expect(hit('Kundin')).toBe('der Kunde');       // schwa dropped
    expect(hit('Ärztin')).toBe('der Arzt');        // and umlauted
  });

  it('resolves the genitive singular', () => {
    expect(hit('Kurses')).toBe('der Kurs');
    expect(hit('Hauses')).toBe('das Haus');
  });

  it('resolves the adverbial -s on time nouns', () => {
    expect(hit('montags')).toBe('der Montag');
  });

  it('resolves the dative -e that survives in fixed phrases', () => {
    expect(hit('Hause')).toBe('das Haus');         // "zu Hause"
  });

  it('does not hand an inflected adjective to a same-spelled noun', () => {
    // `festes` in "ein festes Programm" is the adjective `fest`, which this
    // corpus does not carry. Claiming `das Fest` for it would be a wrong lemma,
    // and a wrong lemma is worse than a miss because nothing surfaces it.
    expect(hit('festes')).toBe(null);
  });

  it('does not strip a verb form into a noun', () => {
    expect(hit('liest')).toBe('lesen');
  });

  it('lets a real feminine card beat the derived one', () => {
    // The derivation is generated last for this reason. Run inside the base-form
    // loop it stole `die Freundin` from itself whenever `der Freund` came first in
    // corpus order, and took `Freundinnen` off that card's own plural — which is
    // how it surfaced: corpus:validate's reader probe dropped 168/200 to 165/200.
    const both = buildMatcher([
      w({ id: 'v:freund', term: 'der Freund', pos: 'noun', gender: 'der', plural: 'die Freunde' }),
      w({ id: 'v:freundin', term: 'die Freundin', pos: 'noun', gender: 'die', plural: 'die Freundinnen' }),
    ]);
    const h = (s: string) => both.annotate(s)[0]?.word?.term ?? null;
    expect(h('Freundin')).toBe('die Freundin');
    expect(h('Freundinnen')).toBe('die Freundin');
    expect(h('Freund')).toBe('der Freund');
  });
});

// The corpus writes plurals **six** ways and `buildMatcher` used to index only one
// of them, adding the rest to the index verbatim: a card reading `¨-e` contributed
// the literal key "¨-e" while `Vorschläge` — the form a reader actually meets — was
// never indexed. 390 cards were affected. Measured over the six exam papers,
// `Vorschläge`, `Höfe`, `Läden`, `Einwände` and `Patienten` all failed to resolve
// against cards the corpus already teaches, which is the worst direction for a
// coverage meter to be wrong in.
//
// One case per notation, because the repeated failure here is an *incomplete
// enumeration* — the same shape as the gender audit learning three notations one at
// a time, and as the entrance guard listing two of three animations.
describe('plural notations — every one the corpus actually uses', () => {
  const cases: [string, string | null, string | null][] = [
    ['das Wort', 'die Wörter', 'Wörter'],          // full form
    ['der Patient', '-en', 'Patienten'],           // append
    ['der Grenzwert', '-e', 'Grenzwerte'],
    ['das Handy', '-s', 'Handys'],
    ['der Vorschlag', '¨-e', 'Vorschläge'],        // umlaut, then append
    ['der Rock', '¨-e', 'Röcke'],
    ['das Buch', '¨-er', 'Bücher'],
    ['der Mantel', '¨-', 'Mäntel'],                // umlaut, nothing appended
    ['der Einwand', '-wände', 'Einwände'],         // splice on the overlap
    ['der Werdegang', '-gänge', 'Werdegänge'],
    ['der Pullover', '-', 'Pullover'],             // unchanged plural
    ['das Gemüse', 'nur Singular', null],          // assertions: no form at all
    ['die Möbel', 'nur Plural', null],
    ['der Regen', '—', null],
    ['der Laden', null, null],
  ];
  for (const [term, plural, want] of cases) {
    it(`${term} [${plural ?? 'none'}] -> ${want ?? 'no plural'}`, () => {
      expect(pluralForm(term, plural)).toBe(want);
    });
  }

  // The capital matters: umlautStem matched [aou] only, so a noun whose sole back
  // vowel is its capitalised initial came back unchanged — *Angst* produced the
  // plural *Angste*. German capitalises every noun, so this was not an edge case.
  it('umlauts a capitalised initial vowel', () => {
    expect(pluralForm('die Angst', '¨-e')).toBe('Ängste');
    expect(pluralForm('der Arzt', '¨-e')).toBe('Ärzte');
  });

  it('an assertion never becomes an index key', () => {
    const mm = buildMatcher([
      w({ id: 'v:gemuese', term: 'das Gemüse', pos: 'noun', gender: 'das', plural: 'nur Singular' }),
      w({ id: 'v:vorschlag', term: 'der Vorschlag', pos: 'noun', gender: 'der', plural: '¨-e' }),
    ]);
    expect(mm.annotate('nur')[0]?.word ?? null).toBeNull();
    expect(mm.annotate('Vorschläge')[0]?.word?.term).toBe('der Vorschlag');
  });
});

// Pointing the matcher at real news (25 Tagesschau articles, the Leipzig news
// list) on 2026-09-24 found forms it could not read and two it read wrongly.
// Every assertion here is a form that was measured, not imagined.
describe('news German', () => {
  const news = buildMatcher([
    w({ id: 'v:fahren', term: 'fahren', pos: 'verb' }),
    w({ id: 'v:fuehren', term: 'führen', pos: 'verb' }),
    w({ id: 'v:steigen', term: 'steigen', pos: 'verb' }),
    w({ id: 'v:folgen', term: 'folgen', pos: 'verb' }),
    w({ id: 'v:greifen', term: 'greifen', pos: 'verb' }),
    w({ id: 'v:hoch', term: 'hoch', pos: 'adjective' }),
    w({ id: 'v:gross', term: 'groß', pos: 'adjective' }),
    w({ id: 'v:strasse', term: 'die Straße', pos: 'noun', gender: 'die', plural: 'die Straßen' }),
    w({ id: 'v:wahl', term: 'die Wahl', pos: 'noun', gender: 'die', plural: 'die Wahlen' }),
    w({ id: 'v:tag', term: 'der Tag', pos: 'noun', gender: 'der', plural: 'die Tage' }),
    w({ id: 'v:ende', term: 'das Ende', pos: 'noun', gender: 'das', plural: 'die Enden' }),
    w({ id: 'v:zug', term: 'der Zug', pos: 'noun', gender: 'der', plural: '¨-e' }),
    w({ id: 'v:reifen', term: 'der Reifen', pos: 'noun', gender: 'der', plural: '-' }),
    w({ id: 'v:amt', term: 'das Amt', pos: 'noun', gender: 'das', plural: '¨-er' }),
    w({ id: 'v:samt', term: 'der Samt', pos: 'noun', gender: 'der', plural: 'nur Singular' }),
    w({ id: 'v:bund', term: 'der Bund', pos: 'noun', gender: 'der', plural: '¨-e' }),
    w({ id: 'v:wasser', term: 'das Wasser', pos: 'noun', gender: 'das', plural: '-' }),
  ]);
  const at = (text: string, i = 0) => news.annotate(text).filter((s) => s.isWord)[i]?.word?.term ?? null;

  it('reads hoch, which drops its c before an ending', () => {
    expect(at('hohe')).toBe('hoch');
    expect(at('hohen')).toBe('hoch');
  });
  it('reads Swiss spelling, and never lets it touch a real ss word', () => {
    expect(at('gross')).toBe('groß');
    expect(at('Strasse')).toBe('die Straße');
    expect(at('Wasser')).toBe('das Wasser');
  });
  it('treats relative and demonstrative pronouns as grammar, not vocabulary', () => {
    for (const t of ['denen', 'dessen', 'dies', 'diejenigen']) expect(isNeutralWord(t)).toBe(true);
  });
  it('reads a Partizip I as its verb — not as a compound ending in Ende', () => {
    expect(at('steigende')).toBe('steigen');
    expect(at('führenden')).toBe('führen');
    expect(at('folgenden')).toBe('folgen');
  });
  it('splits a compound on a short, listed head', () => {
    expect(at('Wahltag')).toBe('der Tag');
  });
  it('prefers the real head over an accidental one', () => {
    expect(at('Bundesamt')).toBe('das Amt');
  });
  it('never splits a lowercase token as a noun compound', () => {
    expect(at('zugreifen')).not.toBe('der Reifen');
  });
});

// ── Rule 4b: a capitalised word mid-sentence is a noun (2026-10-16) ──────────
//
// Measured over all 24,409 example sentences before shipping: 325 tokens changed
// owner, 24 now resolve to the card they illustrate, none stopped doing so.
describe('capitalised mid-sentence tokens prefer the noun', () => {
  const words: Word[] = [
    w({ id: 'v:bremsen', term: 'bremsen', pos: 'verb' }),
    w({ id: 'n:bremse', term: 'die Bremse', pos: 'noun', gender: 'die', plural: 'die Bremsen' }),
    w({ id: 'v:verdaechtigen', term: 'verdächtigen', pos: 'verb' }),
    w({ id: 'n:verdaechtige', term: 'der/die Verdächtige', pos: 'noun', gender: 'der', plural: 'die Verdächtigen' }),
  ];
  const mm = buildMatcher(words);
  const at = (s: string, tok: string) => mm.annotate(s).find((x) => x.text === tok)?.word?.term ?? null;

  it('gives a capitalised plural after an article to the noun', () => {
    expect(at('Die Bremsen kreischen.', 'Bremsen')).toBe('die Bremse');
    expect(at('Man hat die Verdächtigen befragt.', 'Verdächtigen')).toBe('der/die Verdächtige');
  });

  it('leaves a lowercase form with the verb', () => {
    expect(at('Wir verdächtigen ihn.', 'verdächtigen')).toBe('verdächtigen');
    expect(at('Ich muss jetzt bremsen.', 'bremsen')).toBe('bremsen');
  });

  it('reads a nominalised infinitive as the verb after a singular article or -es adjective', () => {
    expect(at('Er zeigt den Kindern das Bremsen.', 'Bremsen')).toBe('bremsen');
    expect(at('Langes Bremsen ist schlecht.', 'Bremsen')).toBe('bremsen');
  });

  it('matches the singular forms of a der/die noun', () => {
    expect(at('Der Verdächtige schweigt.', 'Verdächtige')).toBe('der/die Verdächtige');
    expect(at('Ein Verdächtiger wurde gesehen.', 'Verdächtiger')).toBe('der/die Verdächtige');
  });
});

// ── Rule 4c: a lowercase token is never a noun (2026-10-16) ─────────────────
//
// Measured over every example sentence: 239 tokens change owner (121 of them
// *alte/alten*, which had been *das Alter*), 9 gain their own card, none lose it.
describe('lowercase tokens prefer the adjective over a same-spelled noun', () => {
  const words: Word[] = [
    w({ id: 'n:alter', term: 'das Alter', pos: 'noun', gender: 'das', plural: 'die Alter' }),
    w({ id: 'a:alt', term: 'alt', pos: 'adjective' }),
    w({ id: 'n:junge', term: 'der Junge', pos: 'noun', gender: 'der', plural: 'die Jungen' }),
    w({ id: 'a:jung', term: 'jung', pos: 'adjective' }),
  ];
  const mm = buildMatcher(words);
  const at = (s: string, tok: string) => mm.annotate(s).find((x) => x.text === tok)?.word?.term ?? null;

  it('reads alte / junge as the adjective', () => {
    expect(at('Das ist eine alte Kirche.', 'alte')).toBe('alt');
    expect(at('Die junge Frau lacht.', 'junge')).toBe('jung');
  });

  it('keeps the capitalised noun', () => {
    expect(at('Im Alter wird man ruhiger.', 'Alter')).toBe('das Alter');
    expect(at('Der Junge spielt Fußball.', 'Junge')).toBe('der Junge');
  });

  it('reads a sentence-initial adjective before a noun as the adjective (4d)', () => {
    expect(at('Alte Möbel stehen im Keller.', 'Alte')).toBe('alt');
    expect(at('Junge Leute tanzen.', 'Junge')).toBe('jung');
  });
});

// ── Rule 4f: the attributive slot is the adjective's (2026-11-30) ────────────
//
// Measured on the golden snapshot (26,443 sentences): 43 lines moved, every one an
// adjective or participle that a same-spelled verb had won — *die gleiche Uniform*
// was `gleichen`, *in naher Zukunft* `sich nähern`, *am achten März* `achten`.
describe('a verb form between a determiner and a noun is the adjective', () => {
  const words: Word[] = [
    w({ id: 'v:heissen', term: 'heißen', pos: 'verb' }),
    w({ id: 'a:heiss', term: 'heiß', pos: 'adjective' }),
    w({ id: 'v:lauten', term: 'lauten', pos: 'verb' }),
    w({ id: 'a:laut', term: 'laut', pos: 'adjective' }),
    w({ id: 'v:lernen', term: 'lernen', pos: 'verb' }),
    w({ id: 'n:laut', term: 'der Laut', pos: 'noun', gender: 'der', plural: 'die Laute' }),
    w({ id: 'v:lesen', term: 'lesen', pos: 'verb' }),
  ];
  const mm = buildMatcher(words);
  const at = (s: string, tok: string) => mm.annotate(s).find((x) => x.text === tok)?.word?.term ?? null;

  it('reads the adjective after an article or a preposition', () => {
    expect(at('Bei dem lauten Konzert hielt ich mir die Ohren zu.', 'lauten')).toBe('laut');
    expect(at('An heißen Tagen trinke ich viel.', 'heißen')).toBe('heiß');
    expect(at('Das war ein Tropfen auf den heißen Stein.', 'heißen')).toBe('heiß');
  });

  it('keeps the verb where a verb stands', () => {
    expect(at('Sie heißen Anna und Tom.', 'heißen')).toBe('heißen');
    expect(at('Wie lautet Ihre Adresse?', 'lautet')).toBe('lauten');
    expect(at('Die Antwort muss lauten: nein.', 'lauten')).toBe('lauten');
    // *zu* marks an infinitive as well as a place, so it never opens the slot.
    expect(at('Es macht Spaß, zu lernen Deutsch.', 'lernen')).toBe('lernen');
  });

  it('reads the adjective where a noun plural sent the token to the verb', () => {
    // *Laute* is the plural of *der Laut*, so rule 4 offered *ich laute* first.
    expect(at('Die laute Musik tut weh.', 'laute')).toBe('laut');
    expect(at('Ich laute die Glocke.', 'laute')).toBe('lauten');
  });

  it('makes no imperative German does not have', () => {
    // *lautest* less its *-t* is *lautes*, which is only ever the adjective.
    expect(at('Vom Platz kam lautes Getöse.', 'lautes')).toBe('laut');
    // …while a stem that swallows the ending's s keeps its imperative.
    expect(at('Lies das bitte!', 'Lies')).toBe('lesen');
  });
});

describe('a vowel-final word joins a compound bare', () => {
  const words: Word[] = [
    w({ id: 'n:radio', term: 'das Radio', pos: 'noun', gender: 'das', plural: 'die Radios' }),
    w({ id: 'n:sendung', term: 'die Sendung', pos: 'noun', gender: 'die', plural: 'die Sendungen' }),
    w({ id: 'n:endung', term: 'die Endung', pos: 'noun', gender: 'die', plural: 'die Endungen' }),
    w({ id: 'n:arbeit', term: 'die Arbeit', pos: 'noun', gender: 'die', plural: 'die Arbeiten' }),
    w({ id: 'n:amt', term: 'das Amt', pos: 'noun', gender: 'das', plural: 'die Ämter' }),
    w({ id: 'n:liebe', term: 'die Liebe', pos: 'noun', gender: 'die', plural: null }),
    w({ id: 'n:brief', term: 'der Brief', pos: 'noun', gender: 'der', plural: 'die Briefe' }),
  ];
  const mm = buildMatcher(words);
  const at = (s: string, tok: string) => mm.annotate(s).find((x) => x.text === tok)?.word?.term ?? null;

  it('cuts Radio|sendung, not Radios|endung', () => {
    expect(at('Die Radiosendung beginnt gleich.', 'Radiosendung')).toBe('die Sendung');
  });

  it('keeps the linking -s after a consonant or a schwa', () => {
    expect(at('Er geht zum Arbeitsamt.', 'Arbeitsamt')).toBe('das Amt');
    expect(at('Sie schreibt einen Liebesbrief.', 'Liebesbrief')).toBe('der Brief');
  });
});

describe('the indefinite pronouns take their cases', () => {
  const mm = buildMatcher([
    w({ id: 'p:jemand', term: 'jemand', pos: 'pronoun' }),
    w({ id: 'p:niemand', term: 'niemand', pos: 'pronoun' }),
  ]);
  const at = (s: string, tok: string) => mm.annotate(s).find((x) => x.text === tok)?.word?.term ?? null;
  it('reads jemanden, niemandem and the genitive as the card', () => {
    expect(at('Ich habe jemanden gesehen.', 'jemanden')).toBe('jemand');
    expect(at('Er hat niemandem geholfen.', 'niemandem')).toBe('niemand');
    expect(at('Das ist jemandes Schuld.', 'jemandes')).toBe('jemand');
  });
});

describe('a separable verb owns its particle, and a pattern card its zu-infinitive', () => {
  const mm = buildMatcher([
    w({ id: 'v:darstellen', term: 'darstellen', pos: 'verb' }),
    w({ id: 'v:anrufen', term: 'anrufen', pos: 'verb' }),
    w({ id: 'v:zurueck', term: 'zurückführen auf', pos: 'verb' }),
    w({ id: 'p:ab', term: 'ab', pos: 'preposition' }),
    w({ id: 'v:abholen', term: 'abholen', pos: 'verb' }),
    w({ id: 'n:problem', term: 'das Problem', pos: 'noun', gender: 'das', plural: 'die Probleme' }),
  ]);
  const read = (s: string) => mm.annotate(s).filter((x) => x.isWord).map((x) => `${x.text}=${x.word?.term ?? '∅'}${x.particle ? '*' : ''}`);
  it('reads the particle at the clause end as the verb, marked as its particle', () => {
    expect(read('Sie stellt das Problem dar.')).toContain('dar=darstellen*');
    expect(read('Ich rufe dich morgen an.')).toContain('an=anrufen*');
    expect(read('Ich hole dich ab.')).toContain('ab=abholen*');
  });
  it('leaves a preposition alone when no verb claims it', () => {
    expect(read('Ab morgen bin ich da.')).toContain('Ab=ab');
  });
  it('reads a governed card named without its case, in all its forms', () => {
    expect(read('Das ist auf den Regen zurückzuführen.')).toContain('zurückzuführen=zurückführen auf');
    expect(read('Sie führt das Problem auf den Regen zurück.')).toEqual(expect.arrayContaining(['führt=zurückführen auf', 'zurück=zurückführen auf*']));
  });
});

describe('a capitalised noun at the clause end is not a particle (2026-12-13)', () => {
  const mm = buildMatcher([
    w({ id: 'v:halten', term: 'halten', pos: 'verb' }),
    w({ id: 'v:standhalten', term: 'standhalten', pos: 'verb' }),
    w({ id: 'n:stand', term: 'der Stand', pos: 'noun', gender: 'der', plural: 'die Stände' }),
    w({ id: 'v:gehen', term: 'gehen', pos: 'verb' }),
    w({ id: 'v:weggehen', term: 'weggehen', pos: 'verb' }),
    w({ id: 'n:weg', term: 'der Weg', pos: 'noun', gender: 'der', plural: 'die Wege' }),
  ]);
  const read = (s: string) => mm.annotate(s).filter((x) => x.isWord).map((x) => `${x.text}=${x.word?.term ?? '∅'}${x.particle ? '*' : ''}`);
  it('still reads the lowercase particle', () => {
    expect(read('Das Haus hielt dem Sturm stand.')).toEqual(expect.arrayContaining(['hielt=standhalten', 'stand=standhalten*']));
  });
  it('leaves the noun to its own card', () => {
    expect(read('Wir halten unser Wissen auf dem neuesten Stand.')).toEqual(expect.arrayContaining(['halten=halten', 'Stand=der Stand']));
    expect(read('Er geht seinen eigenen Weg.')).toEqual(expect.arrayContaining(['geht=gehen', 'Weg=der Weg']));
  });
});

describe('the Perfekt participle, the reflexive phrase card, and the noun inside a sentence', () => {
  const mm = buildMatcher([
    w({ id: 'v:verletzen', term: 'verletzen', pos: 'verb' }),
    w({ id: 'a:verletzt', term: 'verletzt', pos: 'adjective' }),
    w({ id: 'p:abzeichnen', term: 'sich abzeichnen', pos: 'phrase' }),
    w({ id: 'v:zeichnen', term: 'zeichnen', pos: 'verb' }),
    w({ id: 'v:einschraenken', term: 'einschränken', pos: 'verb' }),
    w({ id: 'n:schrank', term: 'der Schrank', pos: 'noun', gender: 'der', plural: 'die Schränke' }),
    w({ id: 'v:loswerden', term: 'loswerden', pos: 'verb' }),
    w({ id: 'p:wir', term: 'wir', pos: 'pronoun' }),
    w({ id: 'v:spenden', term: 'spenden', pos: 'verb' }),
    w({ id: 'v:lauten', term: 'lauten', pos: 'verb' }),
    w({ id: 'a:laut', term: 'laut', pos: 'adjective' }),
    w({ id: 'v:heissen', term: 'heißen', pos: 'verb' }),
    w({ id: 'a:heiss', term: 'heiß', pos: 'adjective' }),
  ]);
  const at = (s: string, tok: string) => mm.annotate(s).find((x) => x.text === tok)?.word?.term ?? null;
  it('reads the participle that closes a clause with haben as the verb, and keeps it after sein', () => {
    expect(at('Er hat sich verletzt.', 'verletzt')).toBe('verletzen');
    expect(at('Ich weiß, dass er sich verletzt hat.', 'verletzt')).toBe('verletzen');
    expect(at('Er ist verletzt.', 'verletzt')).toBe('verletzt');
  });
  it('conjugates a reflexive card filed as a phrase, and gives it its particle', () => {
    const segs = mm.annotate('Ein Trend zeichnet sich ab.');
    expect(segs.filter((x) => x.word?.term === 'sich abzeichnen').map((x) => x.text)).toEqual(['zeichnet', 'ab']);
    expect(at('Er zeichnet ein Bild.', 'zeichnet')).toBe('zeichnen');
  });
  it('never reads a capital inside the sentence as a separable stem, nor a pronoun as an imperative', () => {
    expect(at('Ich räume die Teller in den Schrank ein.', 'Schrank')).toBe('der Schrank');
    expect(at('Wir müssen los, der Bus kommt.', 'Wir')).toBe('wir');
  });
  it('reads the attributive adjective after a finite verb, but not after a pronoun', () => {
    expect(at('Das Publikum spendet lauten Beifall.', 'lauten')).toBe('laut');
    expect(at('Sie heißen Anna.', 'heißen')).toBe('heißen');
  });
});

// ── 2026-10-17: verbs over nouns, particles at the clause end ────────────────
//
// Measured over every example sentence: 706 tokens changed owner, 29 gained their
// own card, none lost it — *Ich komme aus Spanien* had been `auskommen`, *Ich gehe
// nach Hause* `nachgehen`, *Er macht* `die Macht`.
describe('verb readings and separable particles', () => {
  const words: Word[] = [
    w({ id: 'n:macht', term: 'die Macht', pos: 'noun', gender: 'die', plural: 'die Mächte' }),
    w({ id: 'v:machen', term: 'machen', pos: 'verb' }),
    w({ id: 'v:kommen', term: 'kommen', pos: 'verb' }),
    w({ id: 'v:auskommen', term: 'auskommen', pos: 'verb' }),
    w({ id: 'v:aussehen', term: 'aussehen', pos: 'verb' }),
    w({ id: 'v:sehen', term: 'sehen', pos: 'verb' }),
    w({ id: 'v:profitieren', term: 'profitieren von + D', pos: 'verb' }),
    w({ id: 'p:wer', term: 'wer', pos: 'pronoun' }),
    w({ id: 'n:arm', term: 'der Arm', pos: 'noun', gender: 'der', plural: 'die Arme' }),
    w({ id: 'a:arm', term: 'arm', pos: 'adjective' }),
  ];
  const mm = buildMatcher(words);
  const at = (s: string, tok: string) => mm.annotate(s).find((x) => x.text === tok)?.word?.term ?? null;

  it('reads a lowercase verb form as the verb, not the noun it spells', () => {
    expect(at('Er macht seine Hausaufgaben.', 'macht')).toBe('machen');
  });

  it('wants the particle at the end of the clause, not merely after the verb', () => {
    expect(at('Ich komme aus Spanien.', 'komme')).toBe('kommen');
    expect(at('Wir kommen mit wenig Geld aus.', 'kommen')).toBe('auskommen');
    expect(at('Er sah aus wie sein Vater.', 'sah')).toBe('aussehen');
  });

  it('accepts a pronominal adverb as the governed preposition', () => {
    expect(at('Alle wollen davon profitieren.', 'profitieren')).toBe('profitieren von + D');
  });

  it('reads the cases of wer, and an adjective a dative plural only spells', () => {
    expect(at('Wem gehört das?', 'Wem')).toBe('wer');
    expect(at('Er kommt aus einer armen Familie.', 'armen')).toBe('arm');
  });
});

// ── Rule 4e: a sentence-opening imperative is the verb (2026-11-10) ──────────
//
// *der Klick* and *der Halt* shipped with the exam batch, and «Klick bitte auf den
// Link» went to the noun at once: position 0 is capitalised whatever the class.
describe('a sentence-opening imperative is the verb, not the noun spelled like it', () => {
  const mm = buildMatcher([
    w({ id: 'v:klicken', term: 'klicken', pos: 'verb' }),
    w({ id: 'n:klick', term: 'der Klick', pos: 'noun', gender: 'der', plural: 'die Klicks' }),
    w({ id: 'v:halten', term: 'halten', pos: 'verb' }),
    w({ id: 'n:halt', term: 'der Halt', pos: 'noun', gender: 'der', plural: 'die Halts' }),
  ]);
  const first = (s: string) => mm.annotate(s)[0]?.word?.term ?? null;

  it('reads the verb before a softener, an object pronoun or the polite Sie', () => {
    expect(first('Klick bitte auf den Link.')).toBe('klicken');
    expect(first('Klick mal hier.')).toBe('klicken');
    expect(first('Halt dich fest!')).toBe('halten');
    expect(first('Halt mir bitte die Tür auf.')).toBe('halten');
  });

  it('leaves the noun where nothing says imperative', () => {
    expect(first('Klick und Maus gehören zusammen.')).toBe('der Klick');
    expect(mm.annotate('Das war ein versehentlicher Klick.').at(-2)?.word?.term ?? mm.annotate('Das war ein versehentlicher Klick.').find((x) => x.text === 'Klick')?.word?.term).toBe('der Klick');
    expect(mm.annotate('Der Zug fährt ohne Halt.').find((x) => x.text === 'Halt')?.word?.term).toBe('der Halt');
  });
});

// ── A headword outranks another card's plural, whatever the corpus order ─────
//
// The index said so in a comment and did it only within one card (2026-11-14).
describe("a headword wins over another card's plural, in either corpus order", () => {
  const zeug = w({ id: 'n:zeug', term: 'das Zeug', pos: 'noun', gender: 'das', plural: 'die Zeuge' });
  const zeuge = w({ id: 'n:zeuge', term: 'der Zeuge', pos: 'noun', gender: 'der', plural: 'die Zeugen' });
  const mitte = w({ id: 'n:mitte', term: 'die Mitte', pos: 'noun', gender: 'die', plural: 'die Mitten' });
  const mitten = w({ id: 'a:mitten', term: 'mitten', pos: 'adverb' });
  const owner = (cards: Word[], s: string, tok: string) =>
    buildMatcher(cards).annotate(s).find((x) => x.text === tok)?.word?.term ?? null;

  it('gives the token to the card whose headword it is', () => {
    for (const cards of [[zeug, zeuge], [zeuge, zeug]]) {
      expect(owner(cards, 'Der Zeuge war nie am Tatort.', 'Zeuge')).toBe('der Zeuge');
      expect(owner(cards, 'Räum bitte dein Zeug weg!', 'Zeug')).toBe('das Zeug');
      expect(owner(cards, 'Die Polizei sucht Zeugen.', 'Zeugen')).toBe('der Zeuge');
    }
    for (const cards of [[mitte, mitten], [mitten, mitte]]) {
      expect(owner(cards, 'Die Kirche steht mitten im Dorf.', 'mitten')).toBe('mitten');
      expect(owner(cards, 'In der Mitte steht ein Tisch.', 'Mitte')).toBe('die Mitte');
    }
  });

  it("leaves a verb and a noun's plural to the rules written for that pair", () => {
    // *Fragen* / *fragen*, and the plural *Reisen* beside the nominalised *das Reisen*.
    const cards = [
      w({ id: 'n:frage', term: 'die Frage', pos: 'noun', gender: 'die', plural: 'die Fragen' }),
      w({ id: 'v:fragen', term: 'fragen', pos: 'verb' }),
      w({ id: 'n:reise', term: 'die Reise', pos: 'noun', gender: 'die', plural: 'die Reisen' }),
      w({ id: 'n:reisen', term: 'das Reisen', pos: 'noun', gender: 'das', plural: 'nur Singular' }),
      w({ id: 'v:reisen', term: 'reisen', pos: 'verb' }),
    ];
    expect(owner(cards, 'Die Zuhörer stellten dem Redner Fragen.', 'Fragen')).toBe('die Frage');
    expect(owner(cards, 'Sie erzählt von ihren Reisen.', 'Reisen')).toBe('die Reise');
    expect(owner(cards, 'Wir fragen den Lehrer.', 'fragen')).toBe('fragen');
  });
});

describe('the possessive beside the verb meinen', () => {
  // *meine* and *meinen* are spellings of both; first-wins gave them to the verb, so
  // *Meine Mutter* was "to mean" (rule 4h, 2026-11-30).
  const cards = [
    w({ id: 'p:mein', term: 'mein', pos: 'pronoun' }),
    w({ id: 'v:meinen', term: 'meinen', pos: 'verb' }),
    w({ id: 'n:mutter', term: 'die Mutter', pos: 'noun', gender: 'die', plural: 'die Mütter' }),
    w({ id: 'n:freund', term: 'der Freund', pos: 'noun', gender: 'der', plural: 'die Freunde' }),
    w({ id: 'a:alt', term: 'alt', pos: 'adjective' }),
    w({ id: 'a:gut', term: 'gut', pos: 'adjective' }),
    w({ id: 'n:arbeit', term: 'die Arbeit', pos: 'noun', gender: 'die', plural: 'die Arbeiten' }),
    w({ id: 'n:oma', term: 'die Oma', pos: 'noun', gender: 'die', plural: 'die Omas' }),
    w({ id: 'v:besuchen', term: 'besuchen', pos: 'verb' }),
  ];
  const owners = (s: string, tok: string) =>
    buildMatcher(cards).annotate(s).filter((x) => x.text === tok).map((x) => x.word?.term ?? null);

  it('reads a determiner before its noun phrase as mein', () => {
    expect(owners('Meine Mutter kocht gut.', 'Meine')).toEqual(['mein']);
    expect(owners('Ich besuche meinen alten Freund.', 'meinen')).toEqual(['mein']);
    expect(owners('Sie ist meine beste Freundin.', 'meine')).toEqual(['mein']);
    // The pronoun beside it is another verb's subject: inverted, or in a verb-final clause.
    expect(owners('Heute besuche ich meine Oma.', 'meine')).toEqual(['mein']);
    expect(owners('Wichtig ist, dass ich meine Arbeit mag.', 'meine')).toEqual(['mein']);
  });

  it('keeps the verb beside its subject, or where no noun phrase follows', () => {
    expect(owners('Ich meine, dass es stimmt.', 'meine')).toEqual(['meinen']);
    expect(owners('Was meinen Sie damit?', 'meinen')).toEqual(['meinen']);
    expect(owners('Ich meine Berlin, nicht München.', 'meine')).toEqual(['meinen']);
    expect(owners('Kritiker meinen, dass es stimmt.', 'meinen')).toEqual(['meinen']);
    // A comma ends the clause: the capital after it is no noun the word determines.
    expect(owners('Andere meinen, Freunde seien wichtiger.', 'meinen')).toEqual(['meinen']);
    expect(owners('Ich meine meine Mutter.', 'meine')).toEqual(['meinen', 'mein']);
  });
});

describe('the phrase card, the fixed pattern, and the noun its determiner decides', () => {
  // Three misreadings found reading the serial (BACKLOG 2026-11-30, item 2).
  const cards = [
    w({ id: 'v:haben', term: 'haben', pos: 'verb' }),
    w({ id: 'v:tun', term: 'tun', pos: 'verb' }),
    w({ id: 'v:lesen', term: 'lesen', pos: 'verb' }),
    w({ id: 'v:tragen', term: 'tragen', pos: 'verb' }),
    w({ id: 'a:recht', term: 'recht', pos: 'adjective' }),
    w({ id: 'n:recht', term: 'das Recht', pos: 'noun', gender: 'das', plural: 'die Rechte' }),
    w({ id: 'p:rechthaben', term: 'recht haben', pos: 'phrase' }),
    w({ id: 'p:wehtun', term: 'weh tun', pos: 'phrase' }),
    w({ id: 'p:vermieten', term: 'zu vermieten', pos: 'phrase' }),
    w({ id: 'v:vermieten', term: 'vermieten', pos: 'verb' }),
    w({ id: 'v:absehen', term: 'absehen', pos: 'verb' }),
    w({ id: 'p:abgesehen', term: 'abgesehen von', pos: 'phrase' }),
    w({ id: 'n:regen', term: 'der Regen', pos: 'noun', gender: 'der', plural: null }),
    w({ id: 'n:schild-n', term: 'das Schild', pos: 'noun', gender: 'das', plural: 'die Schilder' }),
    w({ id: 'n:schild-m', term: 'der Schild', pos: 'noun', gender: 'der', plural: 'die Schilde' }),
    w({ id: 'a:alt', term: 'alt', pos: 'adjective' }),
    w({ id: 'a:gut', term: 'gut', pos: 'adjective' }),
  ];
  const mm = buildMatcher(cards);
  const owners = (s: string) => mm.annotate(s).filter((x) => x.isWord)
    .map((x) => `${x.text}=${x.word?.id ?? '-'}${x.particle ? '*' : ''}`);

  it('reads recht haben wherever the two meet, the verb first or last', () => {
    expect(owners('Du hast recht.')).toEqual(expect.arrayContaining(['hast=p:rechthaben', 'recht=p:rechthaben*']));
    expect(owners('Da hast du vollkommen recht.')).toEqual(expect.arrayContaining(['hast=p:rechthaben', 'recht=p:rechthaben*']));
    expect(owners('Da könntest du recht haben.')).toEqual(expect.arrayContaining(['recht=p:rechthaben*', 'haben=p:rechthaben']));
    expect(owners('Ich glaube, dass du recht hast.')).toEqual(expect.arrayContaining(['recht=p:rechthaben*', 'hast=p:rechthaben']));
    expect(owners('Das tut weh.')).toEqual(expect.arrayContaining(['tut=p:wehtun', 'weh=p:wehtun*']));
  });

  it('leaves the adjective, the noun and the zu-infinitive alone', () => {
    expect(owners('Er hat recht gut gelesen.')).toEqual(expect.arrayContaining(['hat=v:haben', 'recht=a:recht']));
    expect(owners('Er hat das Recht.')).toEqual(expect.arrayContaining(['hat=v:haben', 'Recht=n:recht']));
    expect(owners('Er hat keine Lust, die Wohnung zu vermieten.')).toEqual(expect.arrayContaining(['vermieten=v:vermieten']));
  });

  it('reads abgesehen von as the pattern, and the participle of absehen without it', () => {
    expect(owners('Abgesehen von dem Regen war es schön.')).toContain('Abgesehen=p:abgesehen');
    expect(owners('Davon abgesehen war es schön.')).toContain('abgesehen=p:abgesehen');
    expect(owners('Niemand hat das Ende abgesehen.')).toContain('abgesehen=v:absehen');
  });

  it('lets the determiner choose between two nouns spelled alike', () => {
    expect(owners('Er trägt seinen alten Schild.')).toContain('Schild=n:schild-m');
    expect(owners('Ich lese das Schild.')).toContain('Schild=n:schild-n');
    // *ein* is masculine or neuter: nothing to decide, so the first card stands.
    expect(owners('Ich lese ein Schild.')).toContain('Schild=n:schild-n');
  });

  it("gives a plural to the noun that declares it, whatever the other's table lists", () => {
    // Wiktionary lists the rare plural *Schilde* under the sign too.
    const withTables = buildMatcher(cards, {
      'n:schild-n': ['schilde', 'schilden', 'schilder', 'schildern', 'schildes'],
      'n:schild-m': ['schilde', 'schilden', 'schildes'],
    });
    const at = (s: string, tok: string) => withTables.annotate(s).find((x) => x.text === tok)?.word?.id ?? null;
    expect(at('Sie schützten sich mit ihren Schilden.', 'Schilden')).toBe('n:schild-m');
    expect(at('Er las die Namen auf den Schildern.', 'Schildern')).toBe('n:schild-n');
  });
});
