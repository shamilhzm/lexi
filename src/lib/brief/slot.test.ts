// What the feed's slot shows when there is no edition to fetch for today. Seen on
// 2026-12-25: with yesterday's edition on the device and a day whose feed had no
// news box, the slot said *Today's edition arrives when you are online* to a
// learner who was online, while the reader behind it showed yesterday's.
import { describe, it, expect, vi, beforeEach } from 'vitest';

const db = new Map<string, unknown>();
vi.mock('../idb.ts', () => ({
  idbGet: async (k: string) => db.get(k),
  idbSet: async (k: string, v: unknown) => { db.set(k, v); },
  idbDel: async (k: string) => { db.delete(k); },
}));
vi.mock('../../store.ts', () => ({ localDayKey: () => '2026-12-13', notifyLexiconChanged: () => {} }));
vi.stubGlobal('localStorage', { getItem: () => 'on', setItem: () => {}, removeItem: () => {} });

import { slotBrief } from './brief.ts';

const yesterday = { date: '2026-12-12', stories: [] };
const answer = (body: unknown, ok = true) =>
  vi.stubGlobal('fetch', vi.fn(async () => ({ ok, status: ok ? 200 : 503, json: async () => body }) as Response));

beforeEach(() => {
  db.clear();
  db.set('brief:2026-12-12', yesterday);
  db.set('brief:days', ['2026-12-12']);
});

describe('the feed’s slot without today’s edition', () => {
  it('shows the last kept one on a day with no news box', async () => {
    answer({ mostread: {} });
    expect(await slotBrief()).toEqual(yesterday);
  });

  it('shows the last kept one when Wikipedia cannot be reached', async () => {
    answer({}, false);
    expect(await slotBrief()).toEqual(yesterday);
  });

  it('shows nothing when nothing is kept', async () => {
    db.clear();
    answer({ mostread: {} });
    expect(await slotBrief()).toBeNull();
  });
});
