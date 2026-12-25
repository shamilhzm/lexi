// The gate's verdicts, checked whole on pages kept here.
//
// The excerpts are trimmed from the real pages. `node:fs` is answered from `pages`
// for cache paths, so nothing here reads the network or the shared cache.
import { describe, it, expect, vi } from 'vitest';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { attestedForms } from '../corpus/attested.ts';
import type { Word } from '../../src/types.ts';
import { exampleTeachesWord, statesNoPlural, verify, parseRulings, type Candidate } from './verify.ts';

const pages = vi.hoisted(() => new Map<string, string>());
vi.mock('node:fs', async (original) => {
  const fs = await original<typeof import('node:fs')>();
  const cached = (p: unknown) => /wiktionary[\\/]v2/.test(String(p));
  const title = (p: unknown) => decodeURIComponent(String(p).split(/[\\/]/).pop()!.replace(/\.txt$/, '')).replace(/\^/g, '');
  return {
    ...fs,
    mkdirSync: () => undefined,
    existsSync: (p: string) => cached(p) || fs.existsSync(p),
    readFileSync: (p: string, o: BufferEncoding) => (cached(p) ? pages.get(title(p)) ?? '\0MISSING' : fs.readFileSync(p, o)),
  };
});

const page = (title: string, ...sections: string[]) =>
  [`== ${title} ({{Sprache|Deutsch}}) ==`, ...sections].join('\n');
const noun = (genus: string, plural: string, trennung: string) => [
  `=== {{Wortart|Substantiv|Deutsch}}, {{${genus}}} ===`,
  '{{Deutsch Substantiv Übersicht',
  `|Genus=${genus}`,
  '|Nominativ Singular=Wort',
  plural,
  '}}',
  '{{Worttrennung}}',
  `:${trennung}`,
].join('\n');

const anonymity = page('Anonymität', noun('f', '|Nominativ Plural=—', 'An·o·ny·mi·tät, {{kPl.}}'));

describe('statesNoPlural', () => {
  it('reads the table’s dash', () => {
    expect(statesNoPlural(anonymity, 'die')).toBe(true);
  });

  it('does not take a missing plural field for a statement', () => {
    expect(statesNoPlural(page('X', noun('f', '|Genitiv Singular=X', 'X')), 'die')).toBe(false);
    expect(statesNoPlural(page('X', noun('f', '|Nominativ Plural=', 'X')), 'die')).toBe(false);
  });

  it('is withheld where a variant field or the headline gives a plural', () => {
    const variant = noun('f', '|Nominativ Plural=—\n|Nominativ Plural*=Wörter', 'X, {{kPl.}}');
    expect(statesNoPlural(page('X', variant), 'die')).toBe(false);
    expect(statesNoPlural(page('X', noun('f', '|Nominativ Plural=—', 'X, {{Pl.}} Xe')), 'die')).toBe(false);
  });

  it('answers for the card’s gender only', () => {
    const two = page('X', noun('n', '|Nominativ Plural=—', 'X, {{kPl.}}'), noun('m', '|Nominativ Plural=Xe', 'X, {{Pl.}} Xe'));
    expect(statesNoPlural(two, 'das')).toBe(true);
    expect(statesNoPlural(two, 'der')).toBe(false);
  });
});

const card = (over: Partial<Candidate>): Candidate => ({
  term: 'die Anonymität', en: 'anonymity', pos: 'noun', level: 'C1', field: 'x',
  ex: [{ de: 'Die Anonymität ist wichtig.', en: 'Anonymity matters.' },
    { de: 'Er schätzt die Anonymität.', en: 'He values anonymity.' }],
  ...over,
});

describe('a Singularetantum through the gate', () => {
  pages.set('Anonymität', anonymity);

  it('is written "nur Singular", which validate --strict accepts', async () => {
    const v = await verify(card({}), new Set());
    expect(v.reasons).toEqual([]);
    expect(v.card!.plural).toBe('nur Singular');
  });

  it('refuses a stated plural the page denies', async () => {
    const v = await verify(card({ plural: 'die Anonymitäten' }), new Set());
    expect(v.reasons.join()).toMatch(/page says there is none/);
  });

  it('is not overruled by a ruling', async () => {
    const rulings = parseRulings('die Anonymität\tplural\tdie Anonymitäten\tsomewhere\t2026-12-25');
    const v = await verify(card({}), new Set(), [], rulings);
    expect(v.card!.plural).toBe('nur Singular');
    expect(v.ruled).toEqual([]);
  });
});

// *wies*, *zurückgewiesen*: forms no rule makes, so they reach the gate only through
// the table `new-cards.ts` reads for its drafts. Pinned here because nothing held it.
describe('a new verb’s irregular past and participle', () => {
  const draft = (term: string) => ({
    id: `voc:B2:${term}`, term, en: 'x', pos: 'verb', level: 'B2', field: 'x', kind: 'word', ex: [],
  }) as unknown as Word;
  const src = join(mkdtempSync(join(tmpdir(), 'gate-')), 'kaikki.jsonl');
  const entry = (word: string, forms: string[]) =>
    JSON.stringify({ word, pos: 'verb', forms: forms.map((form) => ({ form, tags: ['past'] })) });
  writeFileSync(src, [entry('weisen', ['wies', 'gewiesen']), entry('zurückweisen', ['zurückgewiesen', 'zurückwies', 'zurückzuweisen'])].join('\n'));

  it.each([
    ['weisen', 'Er wies mir den Weg.'],
    ['zurückweisen', 'Er hat den Vorwurf zurückgewiesen.'],
    ['zurückweisen', 'Der Richter wies die Klage zurück.'],
  ])('%s is found through the draft’s own table', async (term, de) => {
    const card = draft(term);
    const { forms } = await attestedForms([card], new Set([card.id]), src);
    const table = { [card.id]: [...forms.get(card.id)!] };
    expect(exampleTeachesWord(card, de, [], null)).toBe(false);
    expect(exampleTeachesWord(card, de, [], table)).toBe(true);
  });
});

describe('a reflexive verb is checked as a verb', () => {
  pages.set('verbünden', page('verbünden', [
    '=== {{Wortart|Verb|Deutsch}} ===', ':{{IPA}} {{Lautschrift|fɛɐ̯ˈbʏndn̩}}',
  ].join('\n')));
  const reflexive = (...de: string[]) => card({
    term: 'sich verbünden', en: 'to ally', pos: 'verb', ex: de.map((s) => ({ de: s, en: 'x.' })),
  });
  const reasons = async (c: Candidate) => (await verify(c, new Set())).reasons.join(' | ');

  it('accepts inflected forms beside their pronoun', async () => {
    expect(await reasons(reflexive(
      'Die Firmen verbünden sich.', 'Ich verbünde mich mit ihnen.',
    ))).toBe('');
    expect(await reasons(reflexive(
      'Er hat sich mit uns verbündet.', 'Wir wollen uns verbünden.',
    ))).toBe('');
    expect(await reasons(reflexive(
      'Ich habe mich mit ihm verbündet.', 'Verbünde dich mit uns.',
    ))).toBe('');
  });

  it('refuses the verb used without the reflexive', async () => {
    expect(await reasons(reflexive('Er verbündet die Parteien.', 'Die Firmen verbünden sich.')))
      .toMatch(/example 1/);
  });

  it('refuses a pronoun that cannot be the subject’s own', async () => {
    expect(await reasons(reflexive('Er verbündet mich mit ihr.', 'Die Firmen verbünden sich.')))
      .toMatch(/example 1/);
  });

  it('refuses a pronoun from another clause', async () => {
    expect(await reasons(reflexive('Er verbündet die Parteien, und sie freuen sich.', 'Die Firmen verbünden sich.')))
      .toMatch(/example 1/);
  });

  it('refuses a sentence without the verb', async () => {
    expect(await reasons(reflexive('Er freut sich.', 'Die Firmen verbünden sich.'))).toMatch(/example 1/);
  });

  it('is not admitted as a phrase', async () => {
    expect(await reasons({ ...reflexive('Sie wollen sich verbünden.', 'Wir müssen sich verbünden.'), pos: 'phrase' }))
      .toMatch(/a reflexive verb/);
  });
});

describe('a governed verb is checked beside its preposition', () => {
  pages.set('verzichten', page('verzichten', [
    '=== {{Wortart|Verb|Deutsch}} ===', ':{{IPA}} {{Lautschrift|fɛɐ̯ˈt͡sɪçtn̩}}',
  ].join('\n')));
  const reasons = async (...de: string[]) => (await verify(card({
    term: 'verzichten auf + A', en: 'to do without', pos: 'verb', ex: de.map((s) => ({ de: s, en: 'x.' })),
  }), new Set())).reasons.join(' | ');

  it('accepts it inflected', async () => {
    expect(await reasons('Er verzichtet auf Zucker.', 'Darauf kann ich verzichten.')).toBe('');
  });
  it('refuses the verb without its preposition', async () => {
    expect(await reasons('Er verzichtet heute.', 'Er verzichtet auf Zucker.')).toMatch(/example 1/);
  });
});

describe('a ruled fact is reported as ruled', () => {
  const ruling = (field: string, value: string) => `die Präparation\t${field}\t${value}\tWikidata L869016\t2026-12-14`;
  const rulings = parseRulings([
    ruling('gender', 'die'), ruling('plural', 'die Präparationen'), ruling('pos', 'noun'), ruling('ipa', 'pʁɛpaʁaˈt͡si̯oːn'),
  ].join('\n'));
  const praeparation = card({
    term: 'die Präparation', en: 'preparation of a specimen',
    ex: [{ de: 'Die Präparation dauert lange.', en: 'It takes long.' }, { de: 'Er lernt die Präparation.', en: 'He learns it.' }],
  });

  it('never says the dictionary supplied it', async () => {
    const v = await verify(praeparation, new Set(), [], rulings);
    expect(v.reasons).toEqual([]);
    expect(v.notes.join(' | ')).not.toMatch(/from dictionary/);
    expect(v.notes).toEqual(expect.arrayContaining([
      'gender die from the ruling', 'plural "die Präparationen" from the ruling', 'IPA from the ruling',
    ]));
  });
});
