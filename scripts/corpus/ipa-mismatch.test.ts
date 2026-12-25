// `corpus:validate` runs the check over the shipped corpus. This proves it fires, by
// putting the borrowed transcriptions the corpus really shipped back onto a copy.
import { describe, it, expect } from 'vitest';
import { PATHS } from './config.ts';
import { loadCorpus } from './lib.ts';
import { checkIpaRulings, ipaMismatches, ipaSkeleton, loadIpaRulings, orthSkeleton } from './ipa-mismatch.ts';

/** term → the other word's IPA it carried. */
const BORROWED: Record<string, string> = {
  'profitieren von + D': 'ˈteːmənɡəˌbiːt',
  'mintgrün': 'ˈvɪkl̩ˌklaɪ̯t',
  'das Kulturerbe': 'ˈɲɪkɔɦɔ',
  'die Selbstfürsorge': 'ˈp͡fleːɡəˌʔaphɛŋɪçkaɪ̯t',
  'umgehen mit + D': 'ˈzuːdl̩n',
  'die Klimagerechtigkeit': 'ˌt͡suˈɡuːtə',
  'seit Langem': 'lɛŋst',
};

describe('an IPA that transcribes another word', () => {
  const corpus = loadCorpus(PATHS.vocab);
  const rulings = loadIpaRulings();

  it('reduces a spelling and its own IPA to the same skeleton', () => {
    for (const [word, ipa] of [['Selbstfürsorge', 'ˈzɛlpstˌfyːɐ̯zɔʁɡə'], ['wichtig', 'ˈvɪçtɪç'], ['Fuchs', 'fʊks']]) {
      expect(ipaSkeleton(ipa)).toBe(orthSkeleton(word));
    }
  });

  it('is on no card nobody has read, and every ruling still describes a hit', () => {
    const { unruled, stale } = checkIpaRulings(corpus, rulings);
    expect(unruled.map((h) => h.w.term)).toEqual([]);
    expect(stale.map((r) => r.id)).toEqual([]);
  });

  it('is caught on each card that shipped with one', () => {
    const copy = structuredClone(corpus);
    for (const [term, ipa] of Object.entries(BORROWED)) copy.find((w) => w.term === term)!.ipa = ipa;
    const { unruled } = checkIpaRulings(copy, rulings);
    expect(unruled.map((h) => h.w.term).sort()).toEqual(Object.keys(BORROWED).sort());
  });

  it('is asked again when a ruled card changes its IPA', () => {
    const copy = structuredClone(corpus);
    const ruled = copy.find((w) => w.id === rulings[0].id)!;
    ruled.ipa = 'ˈvɪkl̩ˌklaɪ̯t';
    const { unruled, stale } = checkIpaRulings(copy, rulings);
    expect(unruled.map((h) => h.w.id)).toEqual([ruled.id]);
    expect(stale.map((r) => r.id)).toEqual([ruled.id]);
  });

  it('ignores the grammar cards, which no learner sees', () => {
    expect(ipaMismatches(corpus).every((h) => h.w.kind === 'word')).toBe(true);
  });
});
