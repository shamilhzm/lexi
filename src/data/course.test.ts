// The course reaches every card (2026-11-28).
//
// Until then a unit taught its 24 commonest words and the course reached one card in
// nine. These tests hold the plan to the corpus: every card the app teaches has one
// home unit at its own level, every sector has a theme, and nothing reaches a unit by
// the frequency deal except a building block. A batch of new cards in a sector no
// unit covers fails here, not as a word the course silently never teaches.
import { describe, it, expect, beforeAll } from 'vitest';
import { readFileSync } from 'node:fs';
import { registerWords, WORDS } from './index.ts';
import { primeFreq, ranksOrThrow } from '../lib/freq.ts';
import { COURSE, UNIT_BY_ID, lessonsOf, unitCards, homeUnitOf, dealtCards, nextLesson, unitsFor } from './course.ts';
import { SECTORS_DE, themeOf } from './themes.ts';
import { ALL_LEVELS, type Word } from '../types.ts';

const corpus: Word[] = JSON.parse(readFileSync('public/data/vocab.json', 'utf8'));
const sectors: { name: string }[] = JSON.parse(readFileSync('public/data/sectors.json', 'utf8'));
beforeAll(() => {
  registerWords(corpus.filter((w) => w.kind !== 'grammar'));
  primeFreq(ranksOrThrow(JSON.parse(readFileSync('public/data/freq.json', 'utf8')), corpus));
});

const taught = () => WORDS.filter((w) => w.kind === 'word' && !w.id.startsWith('usr:'));

describe('every card has a lesson', () => {
  it('gives every card exactly one home unit, at the card’s own level', () => {
    const wrong: string[] = [];
    for (const w of taught()) {
      const u = homeUnitOf(w.id);
      if (!u) wrong.push(`${w.term}: no unit`);
      else if (u.level !== w.level) wrong.push(`${w.term} (${w.level}) in ${u.id}`);
    }
    expect(wrong).toEqual([]);
  });

  it('puts every home card in one of its unit’s lessons, once', () => {
    const seen = new Map<string, string>();
    const twice: string[] = [];
    for (const u of COURSE) for (const l of lessonsOf(u)) for (const w of l.cards) {
      if (homeUnitOf(w.id)?.id !== u.id) continue;
      if (seen.has(w.id)) twice.push(`${w.term}: ${seen.get(w.id)} & ${l.id}`);
      seen.set(w.id, l.id);
    }
    expect(twice).toEqual([]);
    expect(seen.size).toBe(taught().length);
  });

  it('files every sector under a theme', () => {
    // sectors.json also lists *Grammar*, whose cards never load (data/index.ts).
    const used = new Set(taught().map((w) => w.field));
    const missing = sectors.map((s) => s.name).filter((n) => used.has(n) && !(n in SECTORS_DE));
    expect(missing).toEqual([]);
  });

  it('deals out nothing but building blocks', () => {
    // A card whose theme no unit at its level claims would be dealt by frequency
    // into whichever unit's share it fell in: *der Militärputsch* in *Körper und
    // Seele*. Only words that belong to no situation may arrive that way.
    const strays = [...dealtCards()]
      .map((id) => WORDS.find((w) => w.id === id)!)
      .filter((w) => themeOf(w.field) !== 'bausteine')
      .map((w) => `${w.level} ${w.term} (${w.field})`);
    expect(strays).toEqual([]);
  });

  it('numbers lessons in order with stable ids', () => {
    for (const u of COURSE) {
      const ls = lessonsOf(u);
      expect(ls.length, u.id).toBeGreaterThan(0);
      ls.forEach((l, k) => {
        expect(l.n).toBe(k + 1);
        expect(l.id).toBe(`${u.id}:${k + 1}`);
        expect(l.unit).toBe(u.id);
      });
      expect(unitCards(u)).toEqual(ls.flatMap((l) => l.cards));
    }
  });

  it('opens each unit on its own situation, not on building blocks', () => {
    // The lesson a learner meets first is the one the unit is named for.
    const off = COURSE.filter((u) => lessonsOf(u)[0].kind === 'bausteine' || lessonsOf(u)[0].kind === 'more').map((u) => u.id);
    expect(off).toEqual([]);
  });

  it('keeps no unit more than three times its level’s average', () => {
    for (const l of ALL_LEVELS) {
      const us = unitsFor(l);
      const avg = us.reduce((n, u) => n + unitCards(u).length, 0) / us.length;
      for (const u of us) expect(unitCards(u).length, u.id).toBeLessThanOrEqual(avg * 3);
    }
  });
});

describe('the next lesson', () => {
  it('is the first lesson of the level for a learner who has met nothing', () => {
    const l = nextLesson('A1', () => false)!;
    expect(l.id).toBe(`${unitsFor('A1')[0].id}:1`);
  });

  it('skips a lesson whose every word has been studied', () => {
    const first = lessonsOf(unitsFor('A1')[0])[0];
    const met = new Set(first.cards.map((w) => w.id));
    expect(nextLesson('A1', (id) => met.has(id))!.id).not.toBe(first.id);
  });

  it('is nothing once every word of the level has been met', () => {
    expect(nextLesson('C2', () => true)).toBeUndefined();
  });

  it('names only units that exist', () => {
    for (const u of COURSE) expect(UNIT_BY_ID.get(u.id)).toBe(u);
  });
});
