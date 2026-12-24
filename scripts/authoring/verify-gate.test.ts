// The gate's verdicts, checked whole on pages kept here.
//
// The excerpts are trimmed from the real pages. `node:fs` is answered from `pages`
// for cache paths, so nothing here reads the network or the shared cache.
import { describe, it, expect, vi } from 'vitest';
import { statesNoPlural, verify, parseRulings, type Candidate } from './verify.ts';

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
