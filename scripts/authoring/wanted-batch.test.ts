import { describe, it, expect, beforeAll, afterAll, vi } from 'vitest';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { main, readWanted, wantedBatch } from './wanted-batch.ts';
import { verify, cacheFile, type Candidate } from './verify.ts';
import type { Word } from '../../src/types.ts';

const card = (term: string, pos: string, gender: string | null = null) =>
  ({ id: `voc:A1:${term}`, term, pos, gender, plural: null, level: 'A1', en: 'x', kind: 'word', field: 'F', ex: [] }) as unknown as Word;
const corpus = [card('der Hund', 'noun', 'der'), card('essen', 'verb'), card('die Verfügung', 'noun', 'die'), card('sich freuen', 'verb')];
const forms = { 'voc:A1:der Hund': ['hunde', 'hunden'] };

const row = (term: string, extra: object = {}) => ({ term, at: 1, n: 1, ...extra });
const file = (words: object[]) => JSON.stringify({ app: 'lexi-wanted', v: 1, exportedAt: '', words });

describe('wanted words become a batch to author', () => {
  it('fills the word and a noted article, and leaves the rest blank', () => {
    const { drafts } = wantedBatch([row('Die Gepflogenheit', { n: 3, ex: 'Ein Satz.', src: 'Zeitung' })], corpus, forms);
    expect(drafts).toEqual([{
      term: 'die Gepflogenheit', en: '', pos: 'noun', level: '', field: '', gender: 'die', ex: [], asked: 3,
      met: { sentence: 'Ein Satz.', source: 'Zeitung' },
    }]);
    const bare = wantedBatch([row('Fernweh')], corpus, forms).drafts[0];
    expect(bare).toEqual({ term: 'Fernweh', en: '', pos: '', level: '', field: '', ex: [], asked: 1 });
  });

  it.each([
    ['Hund', 'der Hund'], ['der Hund', 'der Hund'], ['Hunden', 'der Hund'],
    ['Verfugung', 'die Verfügung'], ['freuen', 'sich freuen'],
  ])('leaves out %s, a card already', (term, has) => {
    const { drafts, skipped } = wantedBatch([row(term)], corpus, forms);
    expect(drafts).toEqual([]);
    expect(skipped[0].why).toContain(has);
  });

  it('keeps a noun noted with its article though a verb is spelled alike', () => {
    expect(wantedBatch([row('das Essen')], corpus, forms).drafts.map((d) => d.term)).toEqual(['das Essen']);
  });

  it('counts a repeat once, but not the other gender', () => {
    const { drafts, skipped } = wantedBatch(
      [row('Band', { n: 2 }), row('das Band'), row('der Band'), row('band', { ex: 'S.' })], corpus, forms);
    expect(drafts.map((d) => [d.term, d.asked, !!d.met])).toEqual([['das Band', 4, true], ['der Band', 1, false]]);
    expect(skipped).toHaveLength(2);
  });

  // The page is stubbed, so only the blanks can refuse. `verify` still caches it,
  // under a name no word has, and the file goes again.
  it('is refused by the gate while blank', async () => {
    const word = 'Zzprobewort';
    const [draft] = wantedBatch([row(`das ${word}`)], corpus, forms).drafts;
    vi.stubGlobal('fetch', async () => ({ status: 200, json: async () => ({
      parse: { wikitext: `== ${word} ({{Sprache|Deutsch}}) ==\n=== {{Wortart|Substantiv|Deutsch}}, {{n}} ===` },
    }) }));
    try {
      const v = await verify(draft as unknown as Candidate, new Set(), corpus);
      expect(v.ok).toBe(false);
      expect(v.reasons).toEqual(expect.arrayContaining(['no English gloss', 'no example sentences']));
    } finally {
      vi.unstubAllGlobals();
      rmSync(cacheFile(word), { force: true });
    }
  });

  it('refuses a file that is not the export', () => {
    expect(() => readWanted('{"words":[]}')).toThrow('lexi-wanted');
  });
});

describe('the command', () => {
  let dir = '';
  beforeAll(() => { dir = mkdtempSync(join(tmpdir(), 'wanted-')); });
  afterAll(() => rmSync(dir, { recursive: true, force: true }));

  it('writes --out once, never over a file, and keeps the sentence out of ex', () => {
    const input = join(dir, 'in.json'), out = join(dir, 'out.json');
    writeFileSync(input, file([row('Xyzzyq', { ex: 'Ein Xyzzyq.', src: 's' }), row('Hund')]));
    const log: string[] = [];
    main([input, '--out', out], (l) => log.push(l));
    const written = JSON.parse(readFileSync(out, 'utf8'));
    expect(written).toHaveLength(1);
    expect(written[0].ex).toEqual([]);
    expect(log.join('\n')).toMatch(/Hund\s+already a card/);
    writeFileSync(out, 'mine');
    expect(() => main([input, '--out', out], () => {})).toThrow('not overwriting');
    expect(readFileSync(out, 'utf8')).toBe('mine');
  }, 30000);
});
