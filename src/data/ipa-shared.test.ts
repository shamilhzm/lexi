// Two cards with one pronunciation: a homophone, or a borrowed IPA.
//
// Six cards shipped with another word's IPA, three of them since the first commit
// (2026-06-28): *umgehen mit* had *sudeln*'s, *seit Langem* had *längst*'s, *die
// Klimagerechtigkeit* had *zugute*'s, *die PIN eingeben* had *Eingabe*'s, and
// *silbern* and *golden* had *Silber*'s and *Gold*'s (LESSONS, 2026-12-14). Nothing
// on a card's own page could catch that; the corpus as a whole can, because a
// borrowed IPA is a pronunciation two unrelated words now share.
//
// It sees only a pronunciation borrowed from another *card*: on the old data it
// finds four of the six, because *sudeln* and *zugute* are not cards.
//
// So every group of cards with one IPA (stress marks aside) and more than one lemma
// must be ruled below, by name. A new group fails until someone reads it: a true
// homophone joins HOMOPHONES, anything else is repaired through `fix-authored`.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import type { Word } from '../types.ts';

/** Different words that sound alike. Each read against its pages on 2026-12-14. */
const HOMOPHONES = [
  'die Stadt · statt · statt + G', 'der Mann · man', 'das Meer · mehr', 'die Wehr · wer',
  'bunt · der Bund', 'das Malen · mahlen · malen', 'faul · das Foul', 'die Leere · die Lehre',
  'der Wal · die Wahl', 'der Coup · die Kuh', 'das Rad · der Rat', 'die Waise · die Weise',
  'der Tod · tot', 'der Code · der Kot', 'die Mine · die Miene', 'der Block · der Blog',
  'die Waage · vage', 'die Leerstelle · die Lehrstelle', 'die Mathe · die Matte',
  // The verb and its own noun, once *Rad fahren* had its page's stress (2026-12-25).
  'Rad fahren · das Radfahren',
];

/** One word carded twice: a spelling variant or a stray character. Each pair is a
 *  merge, which moves a learner's schedule (`idmap.ts`), so it is owed in BACKLOG
 *  (path-50k 10) rather than done here. Delete a line when its merge lands. */
const ONE_WORD_TWICE = [
  'selbständig · selbstständig', 'der Whiskey · der Whisky', 'der Club · der Klub',
  'die Disco · die Disko', 'der CO2-Ausstoß · der CO₂-Ausstoß',
  'Herzlich willkommen · Herzlich willkommen!', 'die Dynastie · die Dynastíe',
];

/** A governed or phrase card transcribed as its head word alone. Incomplete, not
 *  wrong: the head word is the card's own. */
const HEAD_WORD_ONLY = [
  'das Problem · ein Problem lösen', 'denken · denken an + A', 'warten · warten auf + A',
  'angewiesen · angewiesen sein auf', 'ausrichten · ausrichten auf',
];

const lemma = (t: string) => t.replace(/^(der\/die|der|die|das)\s+/, '').replace(/^sich\s+/, '')
  .replace(/\s*\+\s*[ADG]$/, '').replace(/\s*\(.*\)$/, '').toLowerCase();
/** One spelling of a group, whatever order its terms were written in. */
const groupKey = (terms: string[]) =>
  [...terms].sort((a, b) => lemma(a).localeCompare(lemma(b)) || a.localeCompare(b)).join(' · ');

const RULED = new Set([...HOMOPHONES, ...ONE_WORD_TWICE, ...HEAD_WORD_ONLY].map((g) => groupKey(g.split(' · '))));

function sharedIpaGroups(corpus: Word[]): string[] {
  const byIpa = new Map<string, Word[]>();
  for (const w of corpus) {
    if (w.kind !== 'word' || !w.ipa) continue;
    const k = w.ipa.replace(/[ˈˌ]/g, '');
    byIpa.set(k, [...(byIpa.get(k) ?? []), w]);
  }
  return [...byIpa.values()]
    .filter((g) => new Set(g.map((w) => lemma(w.term))).size > 1)
    .map((g) => groupKey(g.map((w) => w.term)));
}

describe('a pronunciation two cards share', () => {
  const corpus: Word[] = JSON.parse(readFileSync('public/data/vocab.json', 'utf8'));
  const groups = sharedIpaGroups(corpus);

  it('is a ruled homophone, a ruled duplicate, or a head word, never a borrowed IPA', () => {
    expect(groups.filter((g) => !RULED.has(g))).toEqual([]);
  });

  it('rules nothing that is no longer there', () => {
    // A merge or a repair that lands must take its line with it, or the list
    // grows into an allowance for the next borrowed IPA with the same words.
    expect([...RULED].filter((r) => !groups.includes(r))).toEqual([]);
  });

  it('catches three of the six this test was written for, if they came back', () => {
    const copy: Word[] = structuredClone(corpus);
    const put = (term: string, ipa: string) => { copy.find((w) => w.term === term)!.ipa = ipa; };
    put('silbern', copy.find((w) => w.term === 'das Silber')!.ipa!);
    put('golden', copy.find((w) => w.term === 'das Gold')!.ipa!);
    put('seit Langem', copy.find((w) => w.term === 'längst')!.ipa!);
    const unruled = sharedIpaGroups(copy).filter((g) => !RULED.has(g));
    expect(unruled).toEqual(expect.arrayContaining([
      groupKey(['das Silber', 'silbern']), groupKey(['das Gold', 'golden']), groupKey(['längst', 'seit Langem']),
    ]));
  });
});
