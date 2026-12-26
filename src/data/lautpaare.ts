// Lautpaare: two words that differ by one sound, for training the ear (VISION, *A drill
// that starts from the sound*).
//
// Hand-picked for what an English speaker mishears, from the words a person has recorded.
// `lautpaare.test.ts` holds every pair to the cards: both words have a recording by the same
// speaker, so the voice never gives the answer away, and their IPA differs in one sound, the
// one its group is about. `scripts/corpus/voice/pairs.ts` asks the clips themselves, and a
// pair it doubts is left out: a clip that sounds like its neighbour marks a right ear wrong.

export interface Laut {
  id: string;
  /** What the ear is choosing between. */
  en: string;
  /** What to listen for, and how to say it. */
  how: string;
  /** Card ids. In each pair the first word has the sound named first in `sounds`. */
  pairs: readonly (readonly [string, string])[];
  /** The two sides, as the cards' IPA writes them: a pair differs by one from each. */
  sounds: readonly [readonly string[], readonly string[]];
}

const a1 = (t: string) => `voc:A1:${t}`;
const a2 = (t: string) => `voc:A2:${t}`;

export const LAUTE: readonly Laut[] = [
  {
    id: 'lang-kurz', en: 'Long or short',
    how: 'Hold the vowel in the first word. Cut it off in the second, and let your mouth relax.',
    sounds: [['iː', 'yː', 'eː', 'oː', 'aː'], ['ɪ', 'ʏ', 'ɛ', 'ɔ', 'ʊ', 'a']],
    pairs: [
      [a1('die Miete'), a1('die Mitte')], [a2('der Ofen'), a1('offen')], [a2('der Weg'), a1('weg')], [a1('ihn'), a1('in')],
      [a2('stehlen'), a1('stellen')], [a1('fehlen'), a2('fällen')], [a2('sich fühlen'), a1('füllen')],
    ],
  },
  {
    id: 'e-i', en: 'Long e or long i',
    how: 'A German long e sits close to English ee, so it is easily taken for i. For e, open your mouth a little more and keep it still.',
    sounds: [['eː'], ['iː']],
    pairs: [
      [a1('leben'), a1('lieben')], [a1('er'), a1('ihr')], [a1('wer'), a1('wir')],
      [a1('mehr'), a1('mir')], [a1('der Meter'), a1('der Mieter')],
    ],
  },
  {
    id: 'ue', en: 'Ü beside i and u',
    how: 'Say ee, keep your tongue there, and round your lips as if to whistle. That is ü.',
    sounds: [['yː', 'ʏ'], ['iː', 'ɪ', 'uː', 'ʊ']],
    pairs: [
      [a1('die Tür'), a1('das Tier')], [a1('für'), a1('vier')], [a2('die Küste'), a2('die Kiste')],
      [a1('drücken'), a1('drucken')], [a2('kühl'), a2('cool')],
    ],
  },
  {
    id: 'oe', en: 'Ö beside e, o and u',
    how: 'Say a German e, keep your tongue there, and round your lips. That is ö.',
    sounds: [['øː', 'œ'], ['eː', 'ɛ', 'oː', 'uː']],
    pairs: [
      [a1('können'), a1('kennen')], [a1('schön'), a1('schon')], [a1('die Lösung'), a2('die Lesung')], [a2('blöd'), a2('das Blut')],
    ],
  },
  {
    id: 'ch', en: 'Ch beside k, s and sch',
    how: 'Ch is breath, never a stop. After a, o and u it scrapes at the back of the mouth. Everywhere else it is a whispered y.',
    sounds: [['ç', 'x'], ['k', 's', 'ʃ']],
    pairs: [
      [a1('die Kirche'), a2('die Kirsche')], [a1('die Nacht'), a2('nackt')], [a1('dich'), a1('dick')], [a1('der Becher'), a1('der Bäcker')],
      [a2('das Dach'), a2('dass')], [a1('lachen'), a2('lassen')], [a1('auch'), a1('aus')],
    ],
  },
  {
    id: 'z', en: 'Z beside s and t',
    how: 'Z is t and s in one push, also at the front of a word.',
    sounds: [['t͡s'], ['z', 's', 't']],
    pairs: [
      [a2('der Zoo'), a1('so')], [a2('heizen'), a1('heißen')], [a1('der Zoll'), a1('toll')], [a1('die Zahl'), a2('das Tal')], [a1('nichts'), a1('nicht')],
    ],
  },
  {
    id: 'er-e', en: 'The ending -er, -e or -en',
    how: '-er ends open, close to the a in sofa. -e is shorter and higher, and -en is hardly more than an n.',
    sounds: [['ɐ'], ['ə', 'n̩']],
    pairs: [
      [a1('bitter'), a1('bitte')], [a1('der Mieter'), a1('die Miete')],
      [a1('unter'), a1('unten')], [a2('hinter'), a1('hinten')], [a2('der Besucher'), a1('besuchen')], [a1('der Drucker'), a1('drucken')], [a2('der Wecker'), a2('wecken')], [a2('außer'), a2('außen')],
    ],
  },
];
