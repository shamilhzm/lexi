// The Mac app's desktop widgets (2026-12-11). Two promises are tested here: the
// widget is a door that reads and never writes, and its quiz asks nothing the
// scheduler is about to ask. Everything else is layout.
import { describe, it, expect, vi } from 'vitest';
import type { Word } from '../types.ts';
import {
  assignHours, buildWidgetDeck, DUE_HORIZON, HOUR, HOURS, hourStart, QUIZ_SIZE, widgetRow,
  type DeckInput,
} from './widget.ts';

vi.mock('./idb.ts', () => ({
  idbGet: async () => undefined,
  idbSet: async () => undefined,
  idbUpdate: async () => undefined,
  idbSetMany: async () => undefined,
  idbReady: async () => true,
}));

const word = (id: string, extra: Partial<Word> = {}): Word => ({
  id, term: id, en: id, pos: 'noun', level: 'A1',
  gender: null, plural: null, ipa: null, def: null,
  syn: [], ant: [], ex: [], field: 'Test', kind: 'word', ...extra,
});
const noun = (id: string, g: 'der' | 'die' | 'das' = 'der') => word(id, { term: `${g} ${id}`, gender: g });

const NOW = new Date(2026, 11, 11, 14, 25).getTime();
const H0 = hourStart(NOW);

describe('assignHours', () => {
  it('gives each coming hour the next candidate, from the start of this hour', () => {
    const h = assignHours(['a', 'b', 'c'], [], NOW, 3);
    expect(h).toEqual([{ at: H0, id: 'a' }, { at: H0 + HOUR, id: 'b' }, { at: H0 + 2 * HOUR, id: 'c' }]);
  });

  it('keeps an hour’s word while it is still unseen, and never shows it twice', () => {
    // The learner saved *b*, so the briefing now puts it first: the hour that already
    // showed *c* keeps it, and *c* is not given to a later hour as well.
    const keep = [{ at: H0, id: 'c' }];
    const h = assignHours(['b', 'a', 'c'], keep, NOW, 3);
    expect(h.map((x) => x.id)).toEqual(['c', 'b', 'a']);
  });

  it('lets go of a word the learner has since met, and of hours already past', () => {
    const keep = [{ at: H0 - HOUR, id: 'a' }, { at: H0, id: 'gone' }];
    const h = assignHours(['a', 'b'], keep, NOW, 2);
    expect(h.map((x) => x.id)).toEqual(['a', 'b']);
  });

  it('goes round again only when there are fewer words than hours', () => {
    const h = assignHours(['a', 'b'], [], NOW, 5);
    expect(h.map((x) => x.id)).toEqual(['a', 'b', 'a', 'b', 'a']);
    expect(assignHours([], [], NOW)).toEqual([]);
  });
});

describe('widgetRow', () => {
  it('splits the article off a noun whose article is its gender', () => {
    const r = widgetRow(noun('Schwester', 'die'), true);
    expect(r).toMatchObject({ de: 'Schwester', article: 'die', saved: true });
  });

  it('leaves a term whole when its article is not a gender (a plural-only noun)', () => {
    const r = widgetRow(word('Eltern', { term: 'die Eltern', gender: null }), false);
    expect(r).toMatchObject({ de: 'die Eltern', article: null });
  });

  it('shows a plural only as full forms: a marker is no plural', () => {
    expect(widgetRow(word('x', { plural: '—' }), false).plural).toBeNull();
    expect(widgetRow(word('y', { plural: '-' }), false).plural).toBeNull();
    expect(widgetRow(word('z', { plural: 'die Pizzas / die Pizzen' }), false).plural).toBe('die Pizzas / die Pizzen');
  });
});

describe('buildWidgetDeck', () => {
  const input = (over: Partial<DeckInput> = {}): DeckInput => ({
    now: NOW, order: [], metNouns: [], saved: new Set(), keep: [], dueNow: 0, dueLater: [], ...over,
  });

  it('never asks the article of a word the hours are about to show', () => {
    const order = Array.from({ length: HOURS + 10 }, (_, i) => noun(`n${i}`));
    const d = buildWidgetDeck(input({ order }));
    const shown = new Set(d.hours.map((h) => h.id));
    expect(d.quiz.length).toBe(10);
    for (const q of d.quiz) expect(shown.has(q.id)).toBe(false);
  });

  it('lists each word of the hours once, marked saved where it is', () => {
    const order = [noun('a'), noun('b')];
    const d = buildWidgetDeck(input({ order, saved: new Set(['b']) }));
    expect(d.hours).toHaveLength(HOURS);
    expect(d.words.map((w) => [w.id, w.saved])).toEqual([['a', false], ['b', true]]);
  });

  it('asks two met nouns to one guess, while both last', () => {
    const order = Array.from({ length: HOURS + 30 }, (_, i) => noun(`new${i}`));
    const metNouns = Array.from({ length: 30 }, (_, i) => noun(`met${i}`));
    const d = buildWidgetDeck(input({ order, metNouns }));
    expect(d.quiz).toHaveLength(QUIZ_SIZE);
    expect(d.quiz.slice(0, 6).map((q) => q.met)).toEqual([true, true, false, true, true, false]);
    expect(d.quiz.filter((q) => q.met)).toHaveLength(QUIZ_SIZE * 2 / 3);
  });

  it('fills from whichever kind is left', () => {
    const metNouns = [noun('m1'), noun('m2'), noun('m3'), noun('m4')];
    const d = buildWidgetDeck(input({ metNouns }));
    expect(d.quiz.map((q) => q.met)).toEqual([true, true, true, true]);
    expect(d.hours).toEqual([]);
  });

  it('asks no noun the drill cannot ask: no gender, or two', () => {
    const order = [
      ...Array.from({ length: HOURS }, (_, i) => noun(`h${i}`)),
      word('gehen', { pos: 'verb' }),
      word('Jugendliche', { term: 'der/die Jugendliche', gender: 'der' }),
      noun('Tisch'),
    ];
    const d = buildWidgetDeck(input({ order }));
    expect(d.quiz.map((q) => q.id)).toEqual(['Tisch']);
  });

  it('counts what falls due within two days, in order, and nothing already past', () => {
    const dueLater = [NOW + 3 * HOUR, NOW - HOUR, NOW + DUE_HORIZON + 1, NOW + HOUR];
    const d = buildWidgetDeck(input({ dueNow: 7, dueLater }));
    expect(d.dueNow).toBe(7);
    expect(d.dueAt).toEqual([NOW + HOUR, NOW + 3 * HOUR]);
  });
});

describe('currentWidgetDeck reads the store and writes nothing', () => {
  async function fresh() {
    vi.resetModules();
    localStorage.clear();
    const data = await import('../data/index.ts');
    const store = await import('../store.ts');
    const srs = await import('../srs.ts');
    const drills = await import('../views/drills.tsx');
    const widget = await import('./widget.ts');
    return { data, store, srs, drills, widget };
  }

  it('leaves every card, and everything else the learner has, as it was', async () => {
    const { data, store, srs, widget } = await fresh();
    await store.hydrate();
    data.registerWords([noun('a'), noun('b', 'die'), noun('c', 'das')]);
    store.review('a', srs.Rating.Good);
    store.toggleSaved('c');
    const snapshot = () => {
      const { exportedAt: _, ...rest } = JSON.parse(store.exportData());
      return rest;
    };
    const before = snapshot();
    const d = widget.currentWidgetDeck();
    expect(d.quiz.length + d.hours.length).toBeGreaterThan(0);
    expect(snapshot()).toEqual(before);
    expect(store.statusOf('b')).toBe('new');
  });

  it('gives the hours only words the learner has not met', async () => {
    const { data, store, srs, widget } = await fresh();
    data.registerWords([noun('a'), noun('b'), noun('c')]);
    store.review('a', srs.Rating.Good);
    const d = widget.currentWidgetDeck();
    expect(d.hours.length).toBeGreaterThan(0);
    expect(d.hours.some((h) => h.id === 'a')).toBe(false);
  });

  it('does not ask a met noun whose gender drill is due within three days', async () => {
    const { data, store, srs, drills, widget } = await fresh();
    const a = noun('a');
    const b = noun('b', 'die');
    data.registerWords([a, b, noun('c')]);
    store.review('a', srs.Rating.Good);
    store.review('b', srs.Rating.Good);
    // *b*'s gender drill was just answered, so the scheduler asks it again soon.
    store.review(drills.gymId('gender', b), srs.Rating.Good);
    const met = widget.currentWidgetDeck().quiz.filter((q) => q.met).map((q) => q.id);
    expect(met).toContain('a');
    expect(met).not.toContain('b');
  });
});
