// The library's three promises: every book may be shipped, every page is what the source
// says apart from the old ß, and the shelf's figures are the build's.
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { BOOKS } from '../scripts/library/books.ts';
import { modern } from '../scripts/library/spelling.ts';
import { SHELF } from './data/library-index.ts';
import { pageAdvice, type BookText } from './lib/library.ts';
import { wordCount } from './lib/reader/text.ts';
import { parseHash, toHash } from './route.ts';

const DIR = 'public/data/library';
const book = (id: string) => JSON.parse(readFileSync(`${DIR}/${id}.json`, 'utf8')) as BookText;

describe('every book on the shelf may be there', () => {
  it('is in the public domain in the EU and the US', () => {
    for (const b of BOOKS) {
      expect(b.died, `${b.id}: life plus seventy`).toBeLessThanOrEqual(1955);
      expect(b.year, `${b.id}: printed before 1931`).toBeLessThan(1931);
    }
  });

  it('is on the shelf once, with its file, and no file is without a book', () => {
    expect(SHELF.map((b) => b.id).sort()).toEqual(BOOKS.map((b) => b.id).sort());
    expect(readdirSync(DIR).sort()).toEqual(SHELF.map((b) => `${b.id}.json`).sort());
  });
});

describe('the pages', () => {
  it('match the shelf’s count, and none is empty or longer than a page', () => {
    for (const b of SHELF) {
      const t = book(b.id);
      expect(t.pages.length, b.id).toBe(b.pages);
      for (const [i, p] of t.pages.entries()) {
        const n = p.p.reduce((x, s) => x + wordCount(s), 0);
        expect(n, `${b.id} p.${i + 1}`).toBeGreaterThan(0);
        expect(n, `${b.id} p.${i + 1}`).toBeLessThan(900);
      }
    }
  });

  it('carry nothing of the transcription: no licence text, no markup, no notes', () => {
    for (const b of SHELF) {
      const all = book(b.id).pages.flatMap((p) => [p.h ?? '', ...p.p]).join('\n');
      // The match and not the book: a failure once printed all of *Brennendes Geheimnis*.
      const bad = /gutenberg|ebook|transcriber|transkription|^druck von|\[illustration|<\w+>|_\p{L}|=\p{L}/imu.exec(all);
      expect(bad?.[0] ?? '', b.id).toBe('');
    }
  });

  it('head no chapter in capitals, which hide what is a noun', () => {
    for (const b of SHELF) for (const p of book(b.id).pages) if (p.h && p.h.length > 5) expect(p.h, b.id).not.toBe(p.h.toUpperCase());
  });

  it('spell the short vowel’s ß as ss, and leave the long one alone', () => {
    const log = new Map<string, string>();
    expect(modern('daß er mußte, der Fluß, ein bißchen, er wußte', log)).toBe('dass er musste, der Fluss, ein bisschen, er wusste');
    expect(modern('die Straße, groß, er saß, Fuß, heißen, Spaß', log)).toBe('die Straße, groß, er saß, Fuß, heißen, Spaß');
    for (const b of SHELF) {
      const all = book(b.id).pages.flatMap((p) => p.p).join(' ');
      const bad = /(?<!\p{L})(daß|muß|mußte|wußte|läßt|Schloß|Fluß|bißchen)(?!\p{L})/u.exec(all);
      expect(bad?.[0] ?? '', b.id).toBe('');
    }
  });

  it('say how far Lexi teaches them, rising with the level', () => {
    for (const b of SHELF) {
      expect(b.reach).toHaveLength(6);
      for (let i = 1; i < 6; i++) expect(b.reach[i]).toBeGreaterThanOrEqual(b.reach[i - 1]);
    }
    for (let i = 1; i < SHELF.length; i++) expect(SHELF[i].reach[3]).toBeLessThanOrEqual(SHELF[i - 1].reach[3]);
  });
});

describe('the bookmark', () => {
  beforeEach(() => { localStorage.clear(); vi.resetModules(); });

  it('counts a finished page once, and a skipped one never', async () => {
    const lib = await import('./lib/library-store.ts');
    const plans = await import('./lib/plan-store.ts');
    lib.openPage('immensee', 3);                       // leafed ahead
    expect(lib.placeIn('immensee').done).toEqual([]);
    lib.finishPage('immensee', 3, 280, 35);
    lib.finishPage('immensee', 3, 280, 35);            // read again
    expect(lib.placeIn('immensee')).toMatchObject({ at: 4, done: [3] });
    expect(plans.dayLog().lesen).toBe(280);
    lib.finishPage('immensee', 34, 100, 35);           // the last page has no next one
    expect(lib.placeIn('immensee').at).toBe(34);
  });

  it('names the book in hand, and lets a finished one go', async () => {
    const lib = await import('./lib/library-store.ts');
    const n = (id: string) => ({ urteil: 2, tonio: 75 } as Record<string, number>)[id];
    expect(lib.openBook(n)).toBeUndefined();
    lib.openPage('tonio', 0);
    lib.finishPage('urteil', 0, 10, 2);
    lib.finishPage('urteil', 1, 10, 2);
    expect(lib.openBook(n)).toBe('tonio');
  });

  it('survives a damaged key', async () => {
    localStorage.setItem('lexi.library.v1', '{"tonio":{"at":-4,"done":"many"},"x":null}');
    const lib = await import('./lib/library-store.ts');
    expect(lib.placeIn('tonio')).toEqual({ at: 0, done: [], t: 0 });
  });
});

describe('its address', () => {
  it('goes there and back', () => {
    for (const h of ['#/bibliothek', '#/bibliothek/verwandlung', '#/plan']) {
      const r = parseHash(h);
      expect(toHash(r.view, r.target, r.words, r.course, r.unit)).toBe(h);
    }
    expect(parseHash('#/bibliothek/<script>').unit).toBeUndefined();
  });
});

describe('what a page is said to ask', () => {
  it('advises, and never says what the reader is', () => {
    const said = [1, 0.96, 0.9, 0.4].map(pageAdvice);
    expect(new Set(said).size).toBe(4);
    expect(said.join(' ')).not.toMatch(/A1|A2|B1|B2|C1|C2|fluent|beginner|ready/i);
  });
});
