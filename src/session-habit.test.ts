// A learner who turns up every day, driven through the real store and session builder.
//
// A unit test sees one session; these two faults only exist across many. The learner
// remembers with the probability FSRS predicts (seeded, so a rerun prints the same), and
// grades one session a day over the A1 and A2 cards. Drills are answered as the app
// grades them: Good or Again.
//
//   HABIT_DAYS=180 HABIT_SEED=1 npx vitest run src/session-habit.test.ts
//
// prints the measurement; the CHANGELOG entry of 2026-12-26 is ten seeds of it.
import { afterEach, describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import type { Word } from './types.ts';

vi.mock('./lib/idb.ts', () => ({ idbGet: async () => undefined, idbSet: async () => undefined, idbUpdate: async () => undefined, idbSetMany: async () => undefined, idbReady: async () => true }));
vi.mock('./lib/ledger.ts', () => ({ logReview: async () => undefined, dropLastReview: async () => undefined, loadLedger: async () => [], replaceLedger: async () => true }));

const DAY = 86_400_000;
const rng = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

async function habit(days: number, seed: number) {
  vi.resetModules();
  localStorage.clear();
  vi.useFakeTimers();
  const start = new Date('2027-01-01T08:00:00').getTime();
  vi.setSystemTime(start);
  const rnd = rng(seed * 7919);
  vi.spyOn(Math, 'random').mockImplementation(rng(seed * 31 + 5));
  const data = await import('./data/index.ts');
  const store = await import('./store.ts');
  const session = await import('./session.ts');
  const { Rating, State, retrievability } = await import('./srs.ts');
  const cards = JSON.parse(readFileSync('public/data/vocab.json', 'utf8')) as Word[];
  data.registerWords(cards.filter((w) => (w.level === 'A1' || w.level === 'A2') && w.kind === 'word'));
  await store.hydrate();

  const before = new Map<string, string>(); // word → the review that came before it last time
  let reviews = 0, sameNeighbour = 0;
  for (let d = 0; d < days; d++) {
    let t = start + d * DAY;
    vi.setSystemTime(t);
    let queue = session.buildMixedSession({ kind: 'custom', name: 'Today’s session', ids: store.buildBriefing().ids });
    let last = '';
    for (let i = 0; i < queue.length; i++) {
      t += 9_000;
      vi.setSystemTime(t);
      const it = queue[i];
      const card = store.cardOf(it.srsId);
      const isNew = !card || card.state === State.New;
      const p = it.reason.kind === 'retry' ? 0.9 : isNew ? 0.8 : retrievability(card, new Date(t))!;
      const grade = rnd() < p ? Rating.Good : Rating.Again;
      if (it.type === 'flip' && it.reason.kind !== 'retry') {
        if (!isNew) { reviews++; if (before.get(it.srsId) === last) sameNeighbour++; }
        before.set(it.srsId, last);
        last = it.srsId;
      }
      store.review(it.srsId, grade);
      queue = session.withRetry(queue, i, grade, isNew)?.items ?? queue;
    }
  }

  const held = (ids: string[]) => Math.round(ids.reduce((sum, id) => {
    const c = store.cardOf(id);
    return sum + (c ? retrievability(c, new Date()) ?? 0 : 0);
  }, 0));
  const words = data.WORDS.map((w) => w.id);
  const owed = store.dueGymIds().map((id) => (Date.now() - new Date(store.cardOf(id)!.due).getTime()) / DAY);
  return {
    owedDrills: owed.length,
    longestOwedDays: Math.round(Math.max(0, ...owed)),
    sameNeighbour: sameNeighbour / reviews,
    wordsHeld: held(words),
    drillsHeld: held(words.flatMap((id) => ['gender', 'plural', 'recall'].map((m) => `gym:${m}:${id}`))),
  };
}

afterEach(() => { vi.useRealTimers(); vi.restoreAllMocks(); });

describe('ninety days of turning up', () => {
  it('passes no drill over for months, and does not replay the list', async () => {
    const m = await habit(Number(process.env.HABIT_DAYS ?? 90), Number(process.env.HABIT_SEED ?? 1));
    if (process.env.HABIT_DAYS) console.log(JSON.stringify(m));
    // Guards nothing unless more is owed than one session serves.
    expect(m.owedDrills).toBeGreaterThan(40);
    expect(m.longestOwedDays).toBeLessThan(45);
    expect(m.sameNeighbour).toBeLessThan(0.05);
  }, 60_000);

  it('keeps its order for the length of a day', async () => {
    await habit(20, 2);
    const store = await import('./store.ts');
    vi.setSystemTime(Date.now() + DAY);
    const morning = store.buildBriefing();
    expect(morning.due).toBeGreaterThan(5);
    // What falls due in between joins the queue; what was in it keeps its place.
    vi.setSystemTime(Date.now() + 3_600_000);
    const later = store.buildBriefing().ids.filter((id) => morning.ids.includes(id));
    expect(later).toEqual(morning.ids.filter((id) => later.includes(id)));
  }, 60_000);
});
