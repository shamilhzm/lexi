// A launch whose storage opened too late: the history is on the device, not on the page.
import { describe, it, expect, vi } from 'vitest';

const CARDS = 'lexi.cards.v1';
const card = { due: new Date().toISOString(), reps: 9, lapses: 0, state: 2, stability: 9, difficulty: 5, elapsed_days: 1, scheduled_days: 3, last_review: new Date().toISOString() };
const FILE = JSON.stringify({ app: 'lexi', v: 1, cards: { 'voc:A1:der Tisch': card }, misses: [], visits: [], settings: { 'lexi.pace.v1': 'gentle' } });

/** Hydrate with IndexedDB shut, grade one word, then let it open (or not). */
async function boot(opensLater: boolean) {
  vi.resetModules();
  localStorage.clear();
  let ready = false;
  vi.doMock('./lib/idb.ts', () => ({
    idbGet: async () => undefined, idbSet: async () => undefined, idbUpdate: async () => undefined,
    idbSetMany: async () => undefined, idbReady: async () => ready,
    open: async () => { throw new Error('shut'); }, withDb: async () => { throw new Error('shut'); }, LEDGER_STORE: 'reviews',
  }));
  const store = await import('./store.ts');
  await store.hydrate();
  store.review('voc:A1:der Stuhl', 3);
  ready = opensLater;
  return store;
}

describe('storage that opened after the launch', () => {
  it('refuses a backup of the fragment on this page, and does not record one as taken', async () => {
    const store = await boot(true);
    await expect(store.exportBackup()).rejects.toThrow(/Reload Lexi/);
    expect(store.lastBackup()).toBeNull();
  });

  it('refuses a restore the next launch would not see, and changes nothing', async () => {
    const store = await boot(true);
    await expect(store.importData(FILE)).rejects.toThrow(/nothing was changed. Reload Lexi/);
    expect(localStorage.getItem('lexi.pace.v1')).toBeNull();
  });

  it('allows both where localStorage is all there is', async () => {
    const store = await boot(false);
    expect(JSON.parse(await store.exportBackup()).cards).toHaveProperty(['voc:A1:der Stuhl']);
    await store.importData(FILE);
    expect(JSON.parse(localStorage.getItem(CARDS)!)).toHaveProperty(['voc:A1:der Tisch']);
  });
});
