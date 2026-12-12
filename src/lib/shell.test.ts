// The web's half of the Mac app (2026-12-11). The shell is not the only thing that
// can reach a page's globals, so the one property that matters is that a command is
// checked against a closed list before it touches anything.
import { afterEach, describe, it, expect, vi } from 'vitest';
import { answer, CHANGED_SETTLE_MS, LOOKUP_MAX, lookupText, parseCommand, SCAN_MAX, type ShellUi } from './shell.ts';

vi.mock('./idb.ts', () => ({
  idbGet: async () => undefined,
  idbSet: async () => undefined,
  idbUpdate: async () => undefined,
  idbSetMany: async () => undefined,
  idbReady: async () => true,
}));

afterEach(() => { vi.unstubAllGlobals(); vi.useRealTimers(); });

/** A window with the shell in it, and the listeners the store adds at load. */
const macWindow = (shell: Record<string, unknown>) => ({
  __lexiShell: { platform: 'macos', ...shell },
  addEventListener: () => {},
  removeEventListener: () => {},
});

const ui = (): ShellUi & { calls: string[] } => {
  const calls: string[] = [];
  return { calls, go: (v) => calls.push(`go:${v}`), search: (t) => calls.push(`search:${t}`), scan: (t) => calls.push(`scan:${t}`) };
};

describe('lookupText', () => {
  it('drops the quotes and punctuation a selection drags along', () => {
    expect(lookupText('„Zugang“,')).toBe('Zugang');
    expect(lookupText('  der\n  Tisch. ')).toBe('der Tisch');
    expect(lookupText('(Bahnhof)')).toBe('Bahnhof');
  });

  it('keeps a lookup to a phrase', () => {
    expect(lookupText('a'.repeat(200))).toHaveLength(LOOKUP_MAX);
  });
});

describe('parseCommand', () => {
  it('refuses anything that is not exactly one of the shapes', () => {
    for (const x of [null, 1, 'go', [], {}, { kind: 'eval' }, { kind: 'go', view: 'admin' }, { kind: 'go' },
      { kind: 'search', text: 3 }, { kind: 'scan', text: '   ' }, { kind: 'restore', json: '' },
      { kind: 'deck', keep: 'x' }]) {
      expect(parseCommand(x)).toBeNull();
    }
  });

  it('accepts the doors a menu names, and nothing else', () => {
    expect(parseCommand({ kind: 'go', view: 'kurs' })).toEqual({ kind: 'go', view: 'kurs' });
    expect(parseCommand({ kind: 'go', view: 'constructor' })).toBeNull();
  });

  it('folds a search to a lookup, and reads an empty one as the sheet with nothing typed', () => {
    expect(parseCommand({ kind: 'search', text: '“Fernweh”!' })).toEqual({ kind: 'search', text: 'Fernweh' });
    expect(parseCommand({ kind: 'search' })).toEqual({ kind: 'search', text: '' });
  });

  it('cuts a text to scan to a text, not a book', () => {
    const c = parseCommand({ kind: 'scan', text: 'x'.repeat(SCAN_MAX + 50) });
    expect(c && c.kind === 'scan' && c.text.length).toBe(SCAN_MAX);
  });

  it('asks for the reminder and the cards with nothing else attached', () => {
    expect(parseCommand({ kind: 'reminder', time: '07:00' })).toEqual({ kind: 'reminder' });
    expect(parseCommand({ kind: 'cards' })).toEqual({ kind: 'cards' });
  });

  it('takes the hours a deck carries back as a hint, dropping rows that are not hours', () => {
    const c = parseCommand({
      kind: 'deck',
      keep: [{ at: 1, id: 'a' }, { at: Infinity, id: 'b' }, { at: 2, id: '' }, null, { at: 3, id: 'c', extra: 1 }],
    });
    expect(c).toEqual({ kind: 'deck', keep: [{ at: 1, id: 'a' }, { at: 3, id: 'c' }] });
    expect(parseCommand({ kind: 'deck' })).toEqual({ kind: 'deck', keep: [] });
  });
});

describe('answer', () => {
  it('turns a menu command into the navigation a tap makes', async () => {
    const u = ui();
    await answer({ kind: 'go', view: 'session' }, u);
    await answer({ kind: 'search', text: 'Tisch' }, u);
    await answer({ kind: 'scan', text: 'Ein Text.' }, u);
    expect(u.calls).toEqual(['go:session', 'search:Tisch', 'scan:Ein Text.']);
  });

  it('refuses a restore that is not a backup, and does not reload', async () => {
    const reload = vi.fn();
    const r = await answer({ kind: 'restore', json: '{"cards":{}}' }, ui(), reload);
    expect(r.ok).toBe(false);
    await new Promise((res) => setTimeout(res, 80));
    expect(reload).not.toHaveBeenCalled();
  });

  it('hands the Mac the reminder the learner set, and today’s reviews', async () => {
    const store = await import('../store.ts');
    store.setReminderTime('07:30');
    const r = await answer({ kind: 'reminder' }, ui());
    expect(r).toMatchObject({ ok: true, reminder: { time: '07:30', reviewedToday: false } });
    store.setReminderTime(null);
    expect(await answer({ kind: 'reminder' }, ui())).toMatchObject({ reminder: { time: null } });
  });

  it('gives Spotlight the corpus and nothing about the learner', async () => {
    const data = await import('../data/index.ts');
    data.registerWords([
      { id: 'a', term: 'der a', en: 'an a', pos: 'noun', level: 'A1', gender: 'der', plural: null, ipa: null, def: null, syn: [], ant: [], ex: [], field: 'T', kind: 'word' },
      { id: 'g', term: 'Kasus', en: 'case', pos: 'grammar', level: 'A1', gender: null, plural: null, ipa: null, def: null, syn: [], ant: [], ex: [], field: 'T', kind: 'grammar' },
    ]);
    const r = await answer({ kind: 'cards' }, ui());
    expect(r.ok && r.cards).toContainEqual(['a', 'der a', 'an a', 'A1']);
    expect(r.ok && r.cards?.some((c) => c[0] === 'g')).toBe(false);
    for (const row of (r.ok && r.cards) || []) expect(row).toHaveLength(4);
  });

  it('will not hand the shell a backup before progress has loaded', async () => {
    const r = await answer({ kind: 'export' }, ui());
    expect(r.ok).toBe(false);
  });
});

describe('connectShell', () => {
  it('is nothing outside the Mac app', async () => {
    const { connectShell } = await import('./shell.ts');
    expect(() => connectShell(ui())()).not.toThrow();
  });

  it('says ready, refuses unknown commands, and goes quiet once disconnected', async () => {
    vi.resetModules();
    const posted: unknown[] = [];
    let handler: ((raw: unknown) => Promise<unknown>) | null = null;
    vi.stubGlobal('window', macWindow({
      post: async (m: unknown) => { posted.push(m); return null; },
      register: (h: (raw: unknown) => Promise<unknown>) => { handler = h; },
    }));
    const { connectShell } = await import('./shell.ts');
    const u = ui();
    const disconnect = connectShell(u);
    expect(posted).toEqual([{ kind: 'ready' }]);
    expect(await handler!({ kind: 'rm -rf' })).toEqual({ ok: false, error: 'unknown command' });
    expect(await handler!({ kind: 'go', view: 'exam' })).toEqual({ ok: true });
    expect(u.calls).toEqual(['go:exam']);
    disconnect();
    expect(await handler!({ kind: 'go', view: 'feed' })).toEqual({ ok: false, error: 'not ready' });
    expect(u.calls).toEqual(['go:exam']);
  });

  it('tells the shell the learner’s state moved once it settles, not on every change', async () => {
    vi.resetModules();
    vi.useFakeTimers();
    const posted: { kind: string }[] = [];
    vi.stubGlobal('window', macWindow({
      post: async (m: { kind: string }) => { posted.push(m); return null; },
      register: () => {},
    }));
    const store = await import('../store.ts');
    const data = await import('../data/index.ts');
    const { connectShell } = await import('./shell.ts');
    data.registerWords([{
      id: 'a', term: 'der a', en: 'a', pos: 'noun', level: 'A1', gender: 'der', plural: null, ipa: null, def: null,
      syn: [], ant: [], ex: [], field: 'Test', kind: 'word',
    }]);
    const disconnect = connectShell(ui());
    store.toggleSaved('a');
    vi.advanceTimersByTime(CHANGED_SETTLE_MS - 1);
    store.toggleSaved('a');
    vi.advanceTimersByTime(CHANGED_SETTLE_MS - 1);
    expect(posted.filter((m) => m.kind === 'changed')).toHaveLength(0);
    vi.advanceTimersByTime(1);
    expect(posted.filter((m) => m.kind === 'changed')).toHaveLength(1);
    disconnect();
  });
});
