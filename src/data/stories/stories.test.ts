// The serial, held to the corpus (2026-11-28).
//
// A chapter is written by hand, so what a script can check is checked here: that it
// belongs to a unit at its level, that the words it says it teaches are in it and
// filed at that level, that it is readable at that level (Hu & Nation's 95–98% is the
// bar for unassisted reading; a chapter read with taps and an English line may sit a
// little under it), and that its writing task asks for words that exist. What no
// script can check is whether the German is good; that is the Head of German's
// (BOARD.md), which is why chapters stay plain and standard.
import { describe, it, expect, beforeAll } from 'vitest';
import { readFileSync } from 'node:fs';
import { registerWords } from '../index.ts';
import { primeFreq, ranksOrThrow } from '../../lib/freq.ts';
import { setInflections } from '../../lib/inflections.ts';
import { COURSE, UNIT_BY_ID, homeUnitOf, cardByTerm } from '../course.ts';
import { STORIES } from './index.ts';
import { checkStory, storyText, storyUses, type StoryReport } from './check.ts';
import { USES, CHAPTERS } from '../course-index.ts';
import { chapterIndex, storyDeclared, storyWords } from './names.ts';
import { appMatcher } from '../../lib/appMatcher.ts';
import type { Word } from '../../types.ts';

const corpus: Word[] = JSON.parse(readFileSync('public/data/vocab.json', 'utf8'));
const reports = new Map<string, StoryReport>();
beforeAll(() => {
  registerWords(corpus.filter((w) => w.kind !== 'grammar'));
  primeFreq(ranksOrThrow(JSON.parse(readFileSync('public/data/freq.json', 'utf8')), corpus));
  setInflections(JSON.parse(readFileSync('public/data/inflections.json', 'utf8')));
  for (const s of STORIES) reports.set(s.unit, checkStory(s));
});

/** Words a chapter runs to, by level: long enough to be a text, short enough for
 *  one sitting. */
const LENGTH = { A1: [100, 320], A2: [150, 420], B1: [220, 560], B2: [260, 640], C1: [300, 720], C2: [300, 760] } as const;

describe('the serial', () => {
  it('gives every unit one chapter, in course order', () => {
    expect(STORIES.map((s) => s.unit)).toEqual(COURSE.filter((u) => STORIES.some((s) => s.unit === u.id)).map((u) => u.id));
    expect(new Set(STORIES.map((s) => s.unit)).size).toBe(STORIES.length);
    for (const s of STORIES) {
      const u = UNIT_BY_ID.get(s.unit);
      expect(u, s.unit).toBeDefined();
      expect(s.level, s.unit).toBe(u!.level);
    }
  });

  it('reaches every unit of the course', () => {
    const missing = COURSE.filter((u) => !STORIES.some((s) => s.unit === u.id)).map((u) => u.id);
    expect(missing).toEqual([]);
  });

  it('keeps every chapter a sitting long', () => {
    const odd = STORIES.filter((s) => { const n = storyWords(s); const [lo, hi] = LENGTH[s.level]; return n < lo || n > hi; })
      .map((s) => `${s.unit}: ${storyWords(s)}`);
    expect(odd).toEqual([]);
  });

  it('translates every line', () => {
    for (const s of STORIES) for (const p of s.parts) for (const l of p.lines) {
      expect(l.de.trim(), s.unit).not.toBe('');
      expect(l.en.trim(), `${s.unit}: ${l.de}`).not.toBe('');
    }
  });
});

describe('every chapter', () => {
  it('teaches eight or more words, each in the text and filed at its level', () => {
    const bad: string[] = [];
    for (const s of STORIES) {
      const r = reports.get(s.unit)!;
      if (s.teaches.length < 8) bad.push(`${s.unit}: only ${s.teaches.length}`);
      for (const t of r.teachesMissing) bad.push(`${s.unit}: "${t}" is not in the text`);
      for (const t of r.teachesWrongLevel) bad.push(`${s.unit}: "${t}" is not ${s.level}`);
    }
    expect(bad).toEqual([]);
  });

  it('is the home of the words it teaches', () => {
    // A chapter's words open its unit's lessons. One an earlier unit already
    // teaches is not new here, and the chapter should not claim it.
    const elsewhere: string[] = [];
    for (const s of STORIES) for (const t of s.teaches) {
      const w = cardByTerm(t);
      const home = w ? homeUnitOf(w.id)?.id : undefined;
      if (home !== s.unit) elsewhere.push(`${s.unit}: ${t} → ${home}`);
    }
    expect(elsewhere).toEqual([]);
  });

  it('is readable at its level: 90% or more of its words are cards at or below it', () => {
    const hard = STORIES.map((s) => reports.get(s.unit)!).filter((r) => r.level < 0.9)
      .map((r) => `${r.unit}: ${Math.round(r.level * 100)}%`);
    expect(hard).toEqual([]);
  });

  it('uses few words from later levels, and few the corpus lacks', () => {
    const over: string[] = [];
    for (const s of STORIES) {
      const r = reports.get(s.unit)!;
      if (r.above.length > 6) over.push(`${s.unit}: above ${r.above.join(', ')}`);
      if (r.absent.length > 3) over.push(`${s.unit}: absent ${r.absent.join(', ')}`);
    }
    expect(over).toEqual([]);
  });

  it('is built mostly from what the course has taught by then', () => {
    // The spiral: words from earlier levels, words homed in this unit or an earlier
    // one at this level, and the chapter's own. Early chapters sit lowest, because
    // there is less before them.
    const thin = STORIES.map((s) => reports.get(s.unit)!).filter((r) => r.taught < 0.75)
      .map((r) => `${r.unit}: ${Math.round(r.taught * 100)}%`);
    expect(thin).toEqual([]);
  });

  it('declares only names it uses', () => {
    const bad = STORIES.flatMap((s) => reports.get(s.unit)!.namesMissing.map((n) => `${s.unit}: ${n}`));
    expect(bad).toEqual([]);
  });

  // A declared name wins over a card in the reader (2026-11-30), so declaring a word
  // hides it: *Mama* and *England* were declared and stopped being A1 cards. A
  // chapter declares a card-word only when the text means somebody by it, and this
  // list is where that is decided.
  it('declares a word as a name only where the text means a name', () => {
    const NAMES_THAT_ARE_WORDS = ['a1-wohnen: Krause', 'a2-beruf: Lange', 'b1-gesellschaft: Krause', 'b2-kultur: Faust', 'c2-stil: Dorn'];
    const hits = new Set<string>();
    for (const s of STORIES) {
      const declared = storyDeclared(s);
      for (const g of appMatcher().annotate(storyText(s))) {
        if (g.word && !g.viaCompound && declared.has(g.text)) hits.add(`${s.unit}: ${g.text}`);
      }
    }
    expect([...hits].sort()).toEqual(NAMES_THAT_ARE_WORDS);
  });

  it('sets a writing task with phrases and real words', () => {
    for (const s of STORIES) {
      expect(s.task.de.trim(), s.unit).not.toBe('');
      expect(s.task.phrases.length, s.unit).toBeGreaterThanOrEqual(3);
      expect(s.task.use.length, s.unit).toBeGreaterThanOrEqual(4);
      expect(reports.get(s.unit)!.taskUnknown, s.unit).toEqual([]);
    }
  });
});

describe('course-index.ts', () => {
  it('has each chapter\'s uses: node scripts/course-index.ts --write', () => {
    const now: Record<string, string[]> = {};
    for (const s of STORIES) now[s.unit] = storyUses(s);
    expect(USES).toEqual(now);
  });

  it('has the serial\'s index: node scripts/course-index.ts --write', () => {
    expect(CHAPTERS).toEqual(chapterIndex(STORIES));
  });
});
