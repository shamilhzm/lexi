// The plan's arithmetic, and the store's side of it: what a date costs, what it changes
// about a day, and that it never touches a card.
import { describe, it, expect, beforeEach, vi } from 'vitest';
import type { Word } from './types.ts';
import { REVIEW_LOAD } from './data/review-load.ts';
import { SPRECHEN } from './data/sprechen.ts';
import { loadTable, POINTS } from '../scripts/corpus/plan-load.ts';
import { addDays, planCost, projected, reviewsPerNewWord } from './lib/plan.ts';
import { MAX_NEW, studyDays } from './lib/plan-store.ts';

vi.mock('./lib/idb.ts', () => ({
  idbGet: async () => undefined, idbSet: async () => undefined, idbUpdate: async () => undefined,
  idbSetMany: async () => undefined, idbReady: async () => true,
}));

const word = (id: string, extra: Partial<Word> = {}): Word => ({
  id, term: id, en: id, pos: 'noun', level: 'A1', gender: null, plural: null,
  ipa: null, def: null, syn: [], ant: [], ex: [], field: 'S', kind: 'word', ...extra,
});
async function fresh() {
  vi.resetModules();
  const data = await import('./data/index.ts');
  const store = await import('./store.ts');
  const srs = await import('./srs.ts');
  const plans = await import('./lib/plan-store.ts');
  return { data, store, srs, plans };
}
beforeEach(() => { localStorage.clear(); });

describe('the review load is the scheduler’s, not a guess', () => {
  it('matches the script that generates it', () => {
    expect(REVIEW_LOAD.map(([d]) => d)).toEqual(POINTS);
    expect(REVIEW_LOAD.map(([, v]) => v)).toEqual(loadTable());
  }, 60_000);

  it('grows with time and passes through its own points', () => {
    expect(reviewsPerNewWord(0)).toBe(0);
    expect(reviewsPerNewWord(365)).toBe(REVIEW_LOAD.find(([d]) => d === 365)![1]);
    for (let d = 10; d < 1000; d += 45) expect(reviewsPerNewWord(d + 45)).toBeGreaterThanOrEqual(reviewsPerNewWord(d));
  });
});

const minutesFor = (n: number) => Math.round(n / 4);
const input = {
  today: '2027-01-01', goal: 'C2' as const, by: '2027-12-31', week: 6, hoeren: 30, sprechen: 15, minutesFor,
  unmet: { A1: 1300, A2: 1800, B1: 3100, B2: 2500, C1: 4500, C2: 260 }, course: { A1: 300, A2: 300, B1: 300, B2: 300, C1: 500, C2: 200 },
};

describe('what a date costs', () => {
  it('spreads the words over the study days, and orders the levels', () => {
    const c = planCost(input);
    expect(c.words).toBe(13_460);
    expect(c.studyDays).toBe(studyDays('2027-01-01', '2027-12-31', 6));
    expect(c.perDay).toBe(Math.ceil(c.words / c.studyDays));
    expect(c.holds).toBe(true);
    expect(c.milestones.map((m) => m.level)).toEqual(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);
    for (let i = 1; i < c.milestones.length; i++) expect(c.milestones[i].day).toBeGreaterThan(c.milestones[i - 1].day);
    // Every word is met inside the year, give or take the rounding up.
    expect(c.milestones.at(-1)!.day).toBeLessThanOrEqual(365);
  });

  it('shows the last months costing more than the first', () => {
    const c = planCost(input);
    expect(c.months).toHaveLength(12);
    expect(c.peak).toBeGreaterThan(c.first);
    expect(c.months.at(-1)!.wiederholen).toBeGreaterThan(c.months[0].wiederholen * 2);
  });

  it('says a date does not hold, and names one that does', () => {
    const c = planCost({ ...input, by: '2027-03-31' });
    expect(c.holds).toBe(false);
    expect(c.perDay).toBe(MAX_NEW);
    expect(c.earliest).not.toBeNull();
    expect(planCost({ ...input, by: addDays(c.earliest!, 1) }).holds).toBe(true);
  });

  it('survives a date that has passed and a goal already met', () => {
    expect(planCost({ ...input, by: '2026-12-01' }).perDay).toBe(0);
    const none = planCost({ ...input, unmet: {}, course: {} });
    expect(none.words).toBe(0);
    expect(none.milestones).toEqual([]);
  });

  it('projects from the learner’s own pace, and not in the first week', () => {
    expect(projected({ today: '2027-01-05', since: '2027-01-01', metThen: 0, metNow: 100, left: 900 })).toBeNull();
    expect(projected({ today: '2027-01-11', since: '2027-01-01', metThen: 0, metNow: 100, left: 900 })).toBe('2027-04-11');
    expect(projected({ today: '2027-02-01', since: '2027-01-01', metThen: 50, metNow: 50, left: 900 })).toBeNull();
  });
});

describe('what a plan changes about the day', () => {
  const many = Array.from({ length: 400 }, (_, i) => word(`w${i}`));

  it('asks for the date’s words, leaves them to the course, and still serves saved ones', async () => {
    const { data, store, plans } = await fresh();
    data.registerWords(many);
    const today = plans.dayKey();
    store.setGoal({ level: 'A1', date: addDays(today, 9) });
    expect(store.planGoal()).toBeNull();                 // a goal alone is not a plan
    expect(store.buildBriefing().fresh).toBeGreaterThan(0);
    plans.setPlan({ since: today, met: 0, week: 7, hoeren: 30, sprechen: 15 });
    expect(store.planGoal()!.perDay).toBe(Math.min(MAX_NEW, Math.ceil(store.unmetAt('A1') / 10)));
    expect(store.buildBriefing().fresh).toBe(0);
    store.toggleSaved('w3');
    expect(store.buildBriefing().ids).toEqual(['w3']);
  });

  it('serves every due review, not the first sixty', async () => {
    const { data, store, srs, plans } = await fresh();
    data.registerWords(many);
    vi.useFakeTimers();
    try {
      for (let i = 0; i < 150; i++) store.review(`w${i}`, srs.Rating.Good);
      vi.setSystemTime(new Date(Date.now() + 30 * 86_400_000));
      expect(store.buildBriefing().due).toBe(60);
      const today = plans.dayKey();
      store.setGoal({ level: 'C2', date: addDays(today, 300) });
      plans.setPlan({ since: today, met: 0, week: 6, hoeren: 30, sprechen: 15 });
      expect(store.buildBriefing().due).toBe(150);
      plans.setPlan(null);
      expect(store.buildBriefing().due).toBe(60);
    } finally { vi.useRealTimers(); }
  });

  it('does not shrink the day’s number as the day is worked off', async () => {
    const { data, store, srs, plans } = await fresh();
    data.registerWords(many);
    const today = plans.dayKey();
    store.setGoal({ level: 'A1', date: addDays(today, 19) });
    plans.setPlan({ since: today, met: 0, week: 7, hoeren: 30, sprechen: 15 });
    const before = store.planGoal()!.perDay;
    for (let i = 0; i < 12; i++) store.review(`w${i}`, srs.Rating.Good);
    expect(store.planGoal()!.perDay).toBe(before);
  });

  it('keeps the log without a plan, and a tick can be taken back', async () => {
    const { plans } = await fresh();
    plans.logDay('lesen', 300);
    plans.logDay('lesen', 200);
    plans.setDay('hoeren', 30);
    expect(plans.dayLog()).toEqual({ lesen: 500, hoeren: 30 });
    plans.setDay('hoeren', 0);
    plans.setPlan(null);
    expect(plans.dayLog()).toEqual({ lesen: 500 });
    expect(plans.logTotal('lesen')).toBe(500);
  });

  it('reads a damaged key as no plan', async () => {
    localStorage.setItem('lexi.plan.v1', '{"on":{"since":"soon"},"log":[1]}');
    const { plans } = await fresh();
    expect(plans.plan()).toBeNull();
    expect(plans.dayLog()).toEqual({});
  });
});

// Two dead ends on the way up, both found on 2026-12-25 by asking what a learner placed
// at A1 meets in month two.
describe('climbing a level', () => {
  it('brings back the words of a lesson above the filter', async () => {
    const { data, store, srs } = await fresh();
    data.registerWords([word('a0'), word('b0', { level: 'A2' })]);
    store.setLevels(new Set(['A1']));
    store.includeLevels(['b0']);                          // what opening the lesson does
    store.review('b0', srs.Rating.Good);
    vi.useFakeTimers();
    try {
      vi.setSystemTime(new Date(Date.now() + 30 * 86_400_000));
      expect(store.buildBriefing().ids).toContain('b0');
    } finally { vi.useRealTimers(); }
  });

  it('does not feed a beginner C1 words because of one C1 lesson', async () => {
    const { data, store } = await fresh();
    data.registerWords([
      ...Array.from({ length: 60 }, (_, i) => word(`c${i}`, { level: 'C1', field: 'Recht' })),
      ...Array.from({ length: 60 }, (_, i) => word(`a${i}`, { field: 'Essen' })),
    ]);
    store.setLevels(new Set(['A1']));
    store.includeLevels(['c0']);
    const fresh1 = store.buildBriefing().ids.filter((id) => /^[ac]\d/.test(id));
    expect(fresh1.every((id) => id.startsWith('a'))).toBe(true);
  });

  it('still teaches the few words a level was finished without, before the next level’s', async () => {
    const { data, store, srs } = await fresh();
    const a1 = data.WORDS.filter((w) => w.level === 'A1').map((w) => w.id);
    data.registerWords([
      ...Array.from({ length: 60 }, (_, i) => word(`b${i}`, { level: 'A2' })),
      ...Array.from({ length: 40 }, (_, i) => word(`a${i}`)),
    ]);
    for (const id of [...a1, ...Array.from({ length: 39 }, (_, i) => `a${i}`)]) store.review(id, srs.Rating.Good);
    expect(store.studyLevel()).toBe('A2');
    vi.useFakeTimers();
    try {
      vi.setSystemTime(new Date(Date.now() + 86_400_000)); // today's new words are spent
      expect(store.buildBriefing().ids.find((id) => store.statusOf(id) === 'new')).toBe('a39');
    } finally { vi.useRealTimers(); }
  });

  it('moves the learner up when a level’s words are met, and opens the next one once', async () => {
    const { data, store, srs } = await fresh();
    const a1 = data.WORDS.filter((w) => w.level === 'A1').map((w) => w.id);
    data.registerWords([...Array.from({ length: 20 }, (_, i) => word(`a${i}`)), word('b0', { level: 'A2' })]);
    store.setLevels(new Set(['A1']));
    store.setPlacementLevel('A1');
    expect(store.studyLevel()).toBe('A1');
    expect(store.levelUp()).toBeNull();
    for (const id of [...a1, ...Array.from({ length: 20 }, (_, i) => `a${i}`)]) store.review(id, srs.Rating.Good);
    expect(store.studyLevel()).toBe('A2');
    expect(store.levelUp()).toEqual({ finished: 'A1', next: 'A2' });
    expect(store.levels().has('A2')).toBe(true);
    expect(store.levelUp()).toBeNull();
  });
});

describe('the speaking tasks', () => {
  it('has one for each day of the week at each level, none twice', () => {
    const all = Object.values(SPRECHEN).flat();
    for (const l of Object.values(SPRECHEN)) expect(l).toHaveLength(7);
    expect(new Set(all.map((t) => t.de)).size).toBe(all.length);
  });
});
