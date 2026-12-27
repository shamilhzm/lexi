import { describe, it, expect, vi, afterEach } from 'vitest';
import { visited, keepVisit } from './keepVisit.ts';

afterEach(() => { vi.unstubAllGlobals(); });

describe('what a first visit hands the worker', () => {
  const r = 'https://lexi.test/lexi/';

  it('is its data and chunks once each, and never the stamp or another host', () => {
    expect(visited([
      `${r}data/detail/A1.json`, `${r}data/detail/A1.json`, `${r}data/heft/index.json`, `${r}assets/Kurs-abcdefgh.js`,
      `${r}version.json?t=1`, 'https://lexi.test/other/data/x.json', 'https://de.wikipedia.org/data/x',
    ], r)).toEqual([`${r}data/detail/A1.json`, `${r}data/heft/index.json`, `${r}assets/Kurs-abcdefgh.js`]);
  });

  it('asks only for what is not held, and one failure does not stop the rest', async () => {
    const base = `https://lexi.test${import.meta.env.BASE_URL || '/'}data/`;
    const asked: string[] = [];
    vi.stubGlobal('location', { href: 'https://lexi.test/' });
    vi.stubGlobal('performance', { getEntriesByType: () => ['held', 'broken', 'missing'].map((n) => ({ name: `${base}${n}.json` })) });
    vi.stubGlobal('caches', { match: async (u: string) => (u.includes('held') ? new Response('{}') : undefined) });
    vi.stubGlobal('fetch', async (u: string) => { asked.push(u); if (u.includes('broken')) throw new TypeError('x'); return new Response('{}'); });
    await keepVisit();
    expect(asked).toEqual([`${base}broken.json`, `${base}missing.json`]);
  });
});
