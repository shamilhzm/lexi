// Ways a learner's history was lost while every screen looked right (2026-12-26).
// The write guard (`store-persist-guard.test.ts`) mocks `lib/idb.ts`; these run the
// store on a real IndexedDB, because each fault sat between the two.
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';

const CARDS = 'lexi.cards.v1';
const TISCH = 'voc:A1:der Tisch';
const HAUS = 'voc:A1:das Haus';
const DAY = 86_400_000;
/** A word with a year behind it, due now. */
const mature = (reps = 12) => ({
  due: new Date(Date.now() - 1000).toISOString(), reps, lapses: 0, state: 2, stability: 90, difficulty: 5,
  elapsed_days: 90, scheduled_days: 90, last_review: new Date(Date.now() - 90 * DAY).toISOString(),
});

const g = globalThis as unknown as { indexedDB: unknown; window?: EventTarget };
const denied = { open() { throw new DOMException('denied', 'SecurityError'); } };

/** The app as a new page would load it: new modules, same storage. */
async function page() {
  vi.resetModules();
  const idb = await import('./lib/idb.ts');
  const store = await import('./store.ts');
  return { idb, store };
}
async function onDisk(key = CARDS): Promise<any> {
  const { idb } = await page();
  const v = await idb.idbGet<any>(key);
  await idb.closeDb();
  return v;
}

beforeEach(async () => {
  g.indexedDB = new IDBFactory();
  g.window = new EventTarget();
  localStorage.clear();
  const { idb } = await page();
  await idb.idbSetMany([[CARDS, { [TISCH]: mature() }]]);
  await idb.closeDb();
});
afterEach(() => { delete g.window; vi.restoreAllMocks(); });

describe('a grade given before the history has loaded', () => {
  it('is added to the word’s history, not written over it', async () => {
    const { store } = await page();
    store.review(TISCH, 3);
    store.logMiss('gender', 'Tisch');
    await store.hydrate();
    expect(store.cardOf(TISCH)!.reps).toBe(13);
    expect(store.missTotal()).toBe(1);
    store.flushProgress();
    await vi.waitFor(async () => expect((await onDisk())[TISCH].reps).toBe(13));
  });

  it('leaves no trace when it was undone', async () => {
    const { store } = await page();
    store.review(TISCH, 3);
    store.restoreCard(TISCH, undefined);
    await store.hydrate();
    expect(store.cardOf(TISCH)!.reps).toBe(12);
  });
});

describe('a database connection that dies under the page', () => {
  it('still saves the next grade, and its ledger row', async () => {
    const { store, idb } = await page();
    await store.hydrate();
    (await idb.open()).close();
    store.review(TISCH, 3);
    store.flushProgress();
    await vi.waitFor(async () => expect((await onDisk())[TISCH].reps).toBe(13));
    const { loadLedger } = await import('./lib/ledger.ts');
    expect((await loadLedger()).map((e) => e.id)).toEqual([TISCH]);
  });
});

describe('a page that closes right after a grade', () => {
  it('keeps the grade when the database write never finishes', async () => {
    const { store, idb } = await page();
    await store.hydrate();
    const db = await idb.open();
    db.transaction = (() => { throw new DOMException('closing', 'AbortError'); }) as typeof db.transaction;
    store.review(TISCH, 3);
    g.window!.dispatchEvent(new Event('pagehide'));
    const next = (await page()).store;
    await next.hydrate();
    expect(next.cardOf(TISCH)!.reps).toBe(13);
  });
});

describe('a page that closes while a grade is being written', () => {
  /** The store's own write has begun, and stops between its read and its write. */
  async function midWrite() {
    const { store, idb } = await page();
    await store.hydrate();
    const db = await idb.open();
    const begin = db.transaction.bind(db);
    const finish: (() => void)[] = [];
    db.transaction = ((s: string, mode?: IDBTransactionMode) => {
      if (mode !== 'readwrite') return begin(s, mode);
      // Never answers: what a page that is gone sees of its request.
      const held = { objectStore: () => ({ get: () => ({}), put: () => ({}), add: () => ({}) }), abort() {} } as unknown as { oncomplete?: () => void };
      finish.push(() => held.oncomplete?.());
      return held;
    }) as unknown as typeof db.transaction;
    return { store, finish };
  }

  it('keeps the grade', async () => {
    const { store } = await midWrite();
    store.review(TISCH, 3);
    store.flushProgress(); // the write begins, and nothing is waiting any more
    await new Promise((r) => setTimeout(r, 0));
    localStorage.clear(); // as after the 400 ms timer, which stashes nothing
    g.window!.dispatchEvent(new Event('pagehide'));
    const next = (await page()).store;
    await next.hydrate();
    expect(next.cardOf(TISCH)!.reps).toBe(13);
  });

  it('keeps a later grade when only the earlier write lands', async () => {
    const { store, finish } = await midWrite();
    const settle = () => new Promise((r) => setTimeout(r, 0));
    store.review(TISCH, 3);
    store.flushProgress();
    await settle();
    const first = finish.splice(0);
    store.review(HAUS, 3);
    store.flushProgress();
    await settle();
    first.forEach((f) => f());
    await settle();
    const next = (await page()).store;
    await next.hydrate();
    expect(next.cardOf(HAUS)?.reps).toBe(1);
  });

  it('does not bring back a grade that was undone', async () => {
    const { store } = await midWrite();
    store.review(HAUS, 3);
    store.flushProgress();
    store.restoreCard(HAUS, undefined);
    g.window!.dispatchEvent(new Event('pagehide'));
    const next = (await page()).store;
    await next.hydrate();
    expect(next.cardOf(HAUS)).toBeUndefined();
  });
});

describe('a session on a boot without IndexedDB', () => {
  it('is merged back on the next good boot, and never over a longer history', async () => {
    const real = g.indexedDB;
    g.indexedDB = denied;
    const bad = (await page()).store;
    await bad.hydrate();
    bad.review(HAUS, 3);
    bad.review(TISCH, 3); // looks new to this boot
    bad.logMiss('gender', 'Haus');
    bad.flushProgress();

    g.indexedDB = real;
    const good = (await page()).store;
    await good.hydrate();
    expect(good.cardOf(HAUS)?.reps).toBe(1);
    expect(good.cardOf(TISCH)!.reps).toBe(12);
    expect(good.missTotal()).toBe(1);
    good.flushProgress();
    // The fallback copy goes only once IndexedDB holds it.
    await vi.waitFor(() => expect(localStorage.getItem(CARDS)).toBeNull());
    const disk = await onDisk();
    expect(Object.keys(disk).sort()).toEqual([HAUS, TISCH]);
  });

  it('does not come back into a history that was restored since', async () => {
    localStorage.setItem(CARDS, JSON.stringify({ [HAUS]: mature(3) }));
    const { store } = await page();
    await store.importData(JSON.stringify({ app: 'lexi', v: 1, cards: { [TISCH]: mature(4) } }));
    const next = (await page()).store;
    await next.hydrate();
    expect(next.cardOf(HAUS)).toBeUndefined();
    expect(next.cardOf(TISCH)!.reps).toBe(4);
  });

  it('keeps the old copy when moving it into IndexedDB fails', async () => {
    g.indexedDB = new IDBFactory();
    localStorage.setItem(CARDS, JSON.stringify({ [TISCH]: mature() }));
    vi.resetModules();
    const idb = await import('./lib/idb.ts');
    const db = await idb.open();
    const begin = db.transaction.bind(db);
    db.transaction = ((s: string, mode?: IDBTransactionMode) => {
      if (mode === 'readwrite') throw new DOMException('full', 'QuotaExceededError');
      return begin(s, mode);
    }) as typeof db.transaction;
    const store = await import('./store.ts');
    await store.hydrate();
    expect(store.cardOf(TISCH)!.reps).toBe(12);
    expect(JSON.parse(localStorage.getItem(CARDS)!)).toHaveProperty([TISCH]);
  });
});

describe('damaged data', () => {
  it('a restored card with an unreadable date can still be graded, and keeps its history', async () => {
    const { store } = await page();
    await store.importData(JSON.stringify({ app: 'lexi', v: 1, cards: {
      'voc:A1:a': { ...mature(5), due: 'junk' },
      'voc:A1:b': { ...mature(5), last_review: 'junk' },
      'voc:A1:c': { ...mature(5), last_review: undefined },
      'voc:A1:d': { due: 'junk', reps: 3, state: 2 },
      'voc:A1:e': null,
    } }));
    const next = (await page()).store;
    await next.hydrate();
    for (const id of ['voc:A1:a', 'voc:A1:b', 'voc:A1:c']) {
      next.review(id, 3);
      expect(next.cardOf(id)!.reps, id).toBe(6);
    }
    for (const id of ['voc:A1:d', 'voc:A1:e']) { // no schedule to keep: a new word again
      next.review(id, 3);
      expect(next.cardOf(id)!.reps, id).toBe(1);
    }
  });

  // One bad row used to take a surface down for good: `buildBriefing` threw on an
  // exposure of null, so *Heute* could not open and no button could repair it.
  const WRONG = ['null', '0', '"x"', '{}', '[]', '[null]', '[0]', '[{}]', '[[]]', '{"a":null}', '{"a":0}', '{'];
  it.each(WRONG)('every reader survives a setting that holds %s', async (value) => {
    localStorage.getItem = (k: string) => (k.startsWith('lexi.') ? value : null);
    try {
      const { store } = await page();
      const mods = [store, await import('./lib/exam-store.ts'), await import('./lib/reader/library.ts')];
      await store.hydrate();
      let called = 0;
      for (const m of mods) for (const [name, fn] of Object.entries(m as Record<string, unknown>)) {
        if (typeof fn !== 'function' || fn.length > 0) continue;
        if (/^(use|hydrate|export|import|set|applyTextScale|finish|abandon|clear)/.test(name)) continue;
        called++;
        expect(() => (fn as () => unknown)(), name).not.toThrow();
      }
      expect(called).toBeGreaterThan(40);
      // An unreadable level filter means every level, not none.
      expect(store.levels().size).toBeGreaterThan(0);
    } finally { delete (localStorage as { getItem?: unknown }).getItem; }
  });
});
