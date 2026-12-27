// The backup is the only copy of a learner's work that survives a cleared browser,
// so what it carries is a correctness question, not a feature list.
import { describe, it, expect, beforeEach, vi } from 'vitest';

vi.mock('./lib/idb.ts', () => ({
  idbGet: async () => undefined,
  idbSet: async () => undefined,
  idbUpdate: async () => undefined,
  idbSetMany: async () => undefined,
  idbReady: async () => true,
}));

beforeEach(() => { localStorage.clear(); vi.resetModules(); });

describe('exportData', () => {
  it('carries the words a schedule points at — user words and saved texts', async () => {
    // Before 2026-09-24 neither key was exported: a restore brought back the FSRS
    // state of every mined and class-pack word while dropping the words.
    localStorage.setItem('lexi.userwords.v1', JSON.stringify([{ id: 'usr:read:Zugang', term: 'der Zugang' }]));
    localStorage.setItem('lexi.texts.v1', JSON.stringify([{ id: 't1', title: 'x', body: 'y', at: 1 }]));
    const store = await import('./store.ts');
    await store.hydrate();
    const b = JSON.parse(store.exportData());
    expect(JSON.parse(b.settings['lexi.userwords.v1'])[0].id).toBe('usr:read:Zugang');
    expect(b.settings['lexi.texts.v1']).toBeDefined();
  });

  it('carries the exam room — sittings and short-test bests (2026-11-26)', async () => {
    localStorage.setItem('lexi.exam.v1', JSON.stringify({ current: null, past: [{ paperId: 'goethe-a1-01' }] }));
    localStorage.setItem('lexi.quiz.v1', JSON.stringify({ 'mixed:A1': { correct: 9, total: 12 } }));
    const store = await import('./store.ts');
    await store.hydrate();
    const b = JSON.parse(store.exportData());
    expect(JSON.parse(b.settings['lexi.exam.v1']).past[0].paperId).toBe('goethe-a1-01');
    expect(b.settings['lexi.quiz.v1']).toBeDefined();
  });

  it('carries the course: films watched and chapters read (2026-11-28)', async () => {
    localStorage.setItem('lexi.films.v1', JSON.stringify(['a1-artikel']));
    localStorage.setItem('lexi.kurs.v1', JSON.stringify({ read: { 'a1-hallo': 1 } }));
    localStorage.setItem('lexi.plan.v1', JSON.stringify({ on: null, log: { '2026-12-25': { lesen: 300 } } }));
    localStorage.setItem('lexi.library.v1', JSON.stringify({ tonio: { at: 4, done: [0, 1, 2, 3], t: 1 } }));
    const store = await import('./store.ts');
    await store.hydrate();
    const b = JSON.parse(store.exportData());
    expect(JSON.parse(b.settings['lexi.films.v1'])).toEqual(['a1-artikel']);
    expect(JSON.parse(b.settings['lexi.kurs.v1']).read['a1-hallo']).toBe(1);
    expect(JSON.parse(b.settings['lexi.plan.v1']).log['2026-12-25'].lesen).toBe(300);
    expect(JSON.parse(b.settings['lexi.library.v1']).tonio.at).toBe(4);
  });

  it('carries where they hear German, and whether answers chime (2026-11-30)', async () => {
    localStorage.setItem('lexi.region.v1', 'at');
    localStorage.setItem('lexi.chime.v1', '0');
    const store = await import('./store.ts');
    await store.hydrate();
    expect(store.region()).toBe('at');
    expect(store.chimeOn()).toBe(false);
    const b = JSON.parse(store.exportData());
    expect(b.settings['lexi.region.v1']).toBe('at');
    expect(b.settings['lexi.chime.v1']).toBe('0');
    // An unknown region reads as the standard, never as a guess. ('ch' was the
    // unknown one until Switzerland joined on 2026-12-01; 'zz' is never a region.)
    localStorage.setItem('lexi.region.v1', 'zz');
    expect(store.region()).toBeNull();
  });

  it('carries whether the single-key shortcuts are off (2026-12-26)', async () => {
    const store = await import('./store.ts');
    await store.hydrate();
    expect(store.singleKeysOn()).toBe(true);
    store.setSingleKeysOn(false);
    expect(store.singleKeysOn()).toBe(false);
    expect(JSON.parse(store.exportData()).settings['lexi.keys.v1']).toBe('0');
    store.setSingleKeysOn(true);
    expect(localStorage.getItem('lexi.keys.v1')).toBeNull();
  });

  it('carries the reader’s state', async () => {
    // 'lexi.ai.v1' (provider and model) left the list with bring-your-own-key, 2026-10-04.
    for (const k of ['lexi.news.topics.v1', 'lexi.reading.v1', 'lexi.savedfrom.v1', 'lexi.journal.v1']) {
      localStorage.setItem(k, '[]');
    }
    const store = await import('./store.ts');
    await store.hydrate();
    const b = JSON.parse(store.exportData());
    for (const k of ['lexi.news.topics.v1', 'lexi.reading.v1', 'lexi.savedfrom.v1', 'lexi.journal.v1']) {
      expect(b.settings[k]).toBe('[]');
    }
  });

  it('never carries the old AI key, or the removed tutor’s access code', async () => {
    localStorage.setItem('lexi.ai.key.v1', 'sk-secret-do-not-export');
    localStorage.setItem('lexi.tutor.code.v1', 'access-code-do-not-export');
    const store = await import('./store.ts');
    await store.hydrate();
    expect(store.exportData()).not.toContain('sk-secret-do-not-export');
    expect(store.exportData()).not.toContain('access-code-do-not-export');
  });
});
