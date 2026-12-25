// Situations are lists of sector names typed by hand, so each one is held to the corpus.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { SITUATIONS, SITUATION_SIZE, situationIds } from './situations.ts';
import { ALL_LEVELS, type Word } from '../types.ts';

const vocab = (JSON.parse(readFileSync('public/data/vocab.json', 'utf8')) as Word[]).filter((w) => w.kind === 'word');
const w = (id: string, level: Word['level']) => ({ id, level }) as Word;

describe('situations', () => {
  it('names only sectors that exist, each in one situation', () => {
    const fields = new Set(vocab.map((v) => v.field));
    const named = SITUATIONS.flatMap((s) => s.sectors);
    expect(named.filter((s) => !fields.has(s))).toEqual([]);
    expect(named.filter((s, i) => named.indexOf(s) !== i)).toEqual([]);
  });

  it('fills a session for somebody studying only A1 and A2', () => {
    for (const s of SITUATIONS) {
      const n = vocab.filter((v) => (v.level === 'A1' || v.level === 'A2') && s.sectors.includes(v.field)).length;
      expect(n, s.name).toBeGreaterThanOrEqual(SITUATION_SIZE);
    }
  });

  it('serves what waited longest, then the easiest new word, and leaves the rest to its schedule', () => {
    const pool = [w('b1', 'B1'), w('a1-rare', 'A1'), w('a1-common', 'A1'), w('due-late', 'B1'), w('due-early', 'B2'), w('known', 'A1')];
    const at: Record<string, number | null> = { 'due-late': 20, 'due-early': 10, known: null };
    const ids = situationIds(pool, (id) => (id in at ? at[id] : 'new'), (a, b) => a.id.localeCompare(b.id), ALL_LEVELS);
    expect(ids).toEqual(['due-early', 'due-late', 'a1-common', 'a1-rare', 'b1']);
    expect(situationIds(pool, () => 'new', () => 0, ALL_LEVELS, 2)).toHaveLength(2);
  });
});
