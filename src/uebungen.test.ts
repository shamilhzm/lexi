// The practice sheets are typed by hand, so the machine reads them: every unit has one,
// every item has exactly one right answer, and the words belong to the level.
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { registerWords } from './data/index.ts';
import { primeFreq, ranksOrThrow } from './lib/freq.ts';
import { setInflections } from './lib/inflections.ts';
import { COURSE } from './data/course.ts';
import { coverageOf } from './lib/coverage.ts';
import { ALL_LEVELS } from './types.ts';
import type { CEFR, Word } from './types.ts';
import { checkTyped, chipsOf, marked, matchOrder, optionOrder, parseSheets, solved, type Item, type Sheet } from './lib/uebung.ts';
import a1 from './data/uebungen/a1.ts';
import a2 from './data/uebungen/a2.ts';
import b1 from './data/uebungen/b1.ts';
import b2 from './data/uebungen/b2.ts';
import c1 from './data/uebungen/c1.ts';
import c2 from './data/uebungen/c2.ts';

const TEXT: Record<CEFR, string> = { A1: a1, A2: a2, B1: b1, B2: b2, C1: c1, C2: c2 };
const SHEETS: (Sheet & { level: CEFR })[] = ALL_LEVELS.flatMap((level) => parseSheets(TEXT[level]).map((s) => ({ ...s, level })));
const all = SHEETS.flatMap((s) => s.items.map((it, i) => ({ it, at: `${s.unit} ${i + 1}`, level: s.level })));

const corpus: Word[] = JSON.parse(readFileSync('public/data/vocab.json', 'utf8'));
beforeAll(() => {
  registerWords(corpus.filter((w) => w.kind !== 'grammar'));
  primeFreq(ranksOrThrow(JSON.parse(readFileSync('public/data/freq.json', 'utf8')), corpus));
  setInflections(JSON.parse(readFileSync('public/data/inflections.json', 'utf8')));
});

describe('the sheets', () => {
  it('are one a unit, in the course’s order', () => {
    expect(SHEETS.map((s) => s.unit)).toEqual(COURSE.map((u) => u.id));
    for (const s of SHEETS) expect(s.level, s.unit).toBe(COURSE.find((u) => u.id === s.unit)!.level);
  });

  it('have a rule and eight to ten items, never all of one kind', () => {
    for (const s of SHEETS) {
      expect(s.rule, s.unit).toBeTruthy();
      expect(s.items.length, s.unit).toBeGreaterThanOrEqual(8);
      expect(s.items.length, s.unit).toBeLessThanOrEqual(10);
      expect(new Set(s.items.map((i) => i.kind)).size, s.unit).toBeGreaterThan(1);
    }
  });

  it('mark one right choice, and offer no choice twice', () => {
    for (const { it, at } of all) if (it.kind === 'wahl') {
      expect(it.answer, at).toBeGreaterThanOrEqual(0);
      expect(it.options.some((o) => o.includes('*')), at).toBe(false);
      expect(it.options.length, at).toBeGreaterThan(1);
      expect(new Set(it.options).size, at).toBe(it.options.length);
    }
  });

  it('have at most one gap, and a written item always has it', () => {
    for (const { it, at } of all) {
      const gaps = it.prompt.split('___').length - 1;
      expect(gaps, at).toBeLessThanOrEqual(it.kind === 'ordne' ? 0 : 1);
      if (it.kind === 'schreib') expect(gaps, at).toBe(1);
    }
  });

  it('accept their own answers', () => {
    for (const { it, at } of all) {
      if (it.kind === 'schreib') for (const a of it.answers) expect(checkTyped(it, a), at).toEqual({ ok: true });
      if (it.kind === 'ordne') for (const o of it.orders) expect(matchOrder(it, o), at).toBe(o);
    }
  });

  it('use the same pieces in every order of a sentence', () => {
    const bag = (o: string[]) => o.map((c) => c.replace(/,$/, '').toLowerCase()).sort().join('|');
    for (const { it, at } of all) if (it.kind === 'ordne') {
      expect(it.end, at).not.toBe('');
      for (const o of it.orders) expect(bag(o), at).toBe(bag(it.orders[0]));
    }
  });

  it('close every underscore, so no German is left unmarked', () => {
    for (const s of SHEETS) for (const t of [s.rule, ...s.items.map((i) => i.why), ...s.items.map((i) => i.prompt.replace('___', ''))]) {
      expect(marked(t).some((p) => p.text.includes('_')), `${s.unit}: ${t}`).toBe(false);
    }
  });
});

describe('their German', () => {
  // The gender of every noun a choice asks about, against its card.
  it('gives each noun the article its card has', () => {
    const gender = new Map<string, Set<string>>();
    for (const w of corpus) {
      const m = /^(der|die|das) (\p{Lu}[\p{L}-]*)$/u.exec(w.term);
      if (m) gender.set(m[2], (gender.get(m[2]) ?? new Set()).add(m[1]));
    }
    const bad: string[] = [];
    let seen = 0;
    for (const { it, at } of all) {
      if (it.kind !== 'wahl' || it.options.map((o) => o.toLowerCase()).join() !== 'der,die,das') continue;
      const noun = /^.*___ (\p{Lu}[\p{L}-]*)/u.exec(it.prompt)?.[1];
      const g = noun && gender.get(noun);
      if (!g || /Pronomen/.test(it.why)) continue;
      if (/Kinder|Leute/.test(noun!)) continue;                    // plurals
      seen++;
      if (!g.has(it.options[it.answer].toLowerCase())) bad.push(`${at}: ${it.options[it.answer]} ${noun}`);
    }
    expect(bad).toEqual([]);
    expect(seen).toBeGreaterThan(12);
  });

  it('is made of words the level teaches', () => {
    const report: string[] = [];
    for (const s of SHEETS) {
      const lv = ALL_LEVELS.indexOf(s.level);
      const text = s.items.filter((i) => i.kind === 'ordne' || i.prompt.includes('___')).map((i) => solved(i).replace(/\([^)]*\)/g, '')).join('\n');
      const c = coverageOf(text, {
        stateOf: (w: Word) => (ALL_LEVELS.indexOf(w.level) <= lv ? 'known' : 'new'),
        names: new Set(['Paul', 'Maya', 'Köln', 'Lisa', 'Klein', 'Weber', 'Nina', 'Koch', 'Berlin', 'München', 'Hamburg', 'Kafka', 'Müller', 'Spanien', 'Italien', 'Amerika', 'Deutschland']),
      });
      // A compound of two taught words is read, which is the point of the unit about them.
      const hard = c.tokens.filter((t) => t.counted && t.state !== 'known' && !(t.state === 'compound' && t.word && ALL_LEVELS.indexOf(t.word.level) <= lv));
      const share = c.counted ? 1 - hard.length / c.counted : 1;
      if (share < 0.9) {
        report.push(`${s.unit} ${Math.round(share * 100)}%: ${hard.map((t) => `${t.text}${t.word ? ` (${t.word.level})` : ''}`).join(', ')}`);
      }
    }
    expect(report).toEqual([]);
  });
});

describe('marking', () => {
  const typed: Extract<Item, { kind: 'schreib' }> = { kind: 'schreib', prompt: 'Ich ___.', answers: ['möchte'], why: '' };
  it('forgives the keyboard and names the spelling', () => {
    expect(checkTyped(typed, 'möchte')).toEqual({ ok: true });
    expect(checkTyped(typed, ' moechte ')).toEqual({ ok: true, spelling: 'möchte' });
    expect(checkTyped(typed, 'Möchte')).toEqual({ ok: true, spelling: 'möchte' });
    expect(checkTyped(typed, 'mochte')).toEqual({ ok: false });
    expect(checkTyped(typed, '')).toEqual({ ok: false });
  });

  it('never deals a sentence already in order, and deals it the same way twice', () => {
    for (const { it, at } of all) if (it.kind === 'ordne') for (const seed of [1, 7, 4242]) {
      const chips = chipsOf(it, seed);
      expect(matchOrder(it, chips), at).toBeUndefined();
      expect(chipsOf(it, seed)).toEqual(chips);
    }
  });

  it('shows every choice once, and spreads the right one about', () => {
    const place = [0, 0, 0];
    all.forEach(({ it }, seed) => {
      if (it.kind !== 'wahl' || it.options.length !== 3) return;
      const o = optionOrder(it, seed);
      expect([...o].sort()).toEqual([0, 1, 2]);
      place[o.indexOf(it.answer)]++;
    });
    const n = place[0] + place[1] + place[2];
    for (const p of place) expect(p / n).toBeGreaterThan(0.22);
  });
});

describe('the mark that is kept', () => {
  beforeEach(() => { localStorage.clear(); vi.resetModules(); });
  it('is the best first pass, beside the chapters read, and never a schedule', async () => {
    const kurs = await import('./lib/kurs-store.ts');
    kurs.markChapterRead('a1-hallo');
    kurs.recordSheet('a1-hallo', 6, 9);
    kurs.recordSheet('a1-hallo', 4, 9);
    expect(kurs.sheetMark('a1-hallo')).toMatchObject({ best: 6, of: 9 });
    kurs.recordSheet('a1-hallo', 9, 9);
    expect(kurs.sheetMark('a1-hallo')).toMatchObject({ best: 9 });
    expect(kurs.chapterRead('a1-hallo')).toBe(true);
    expect(localStorage.getItem('lexi.cards.v1')).toBeNull();
    localStorage.setItem('lexi.kurs.v1', '{"read":[],"uebung":{"a1-hallo":3}}');
    expect(kurs.sheetMark('a1-hallo')).toBeUndefined();
  });
});
