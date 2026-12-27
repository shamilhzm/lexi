// "Is the app on my phone the latest?" — see lib/build.ts.
//
// The question could not be answered before: an offline-first service worker
// serves the shell from cache, so a fix that landed and a fix that did not looked
// identical. The stamp says what is running and `checkForUpdate` asks the server
// what is deployed; this pins the comparison, and especially the cases where the
// honest answer is "I don't know" rather than a reassuring green tick.
import { describe, it, expect, vi, afterEach } from 'vitest';
import { BUILD, buildLabel, checkForUpdate, reloadIfBuildMoved, stampFrom, shellReady, shellSha, updateNow, resetCaches, AUTORELOAD_KEY, reloadOnReturn, RETURN_KEY, AWAY_MS } from './build.ts';

const realFetch = globalThis.fetch;
afterEach(() => { globalThis.fetch = realFetch; vi.unstubAllGlobals(); });

const serve = (body: unknown, ok = true, status = 200) => {
  globalThis.fetch = vi.fn(async () => ({
    ok, status, json: async () => body,
  })) as unknown as typeof fetch;
};

// The stamp lives in the shell's two `<meta>` tags, not in the bundle (2026-11-30):
// compiled into the entry, it renamed the entry and 14 chunks on every deploy.
describe('stampFrom', () => {
  const page = (tags: Record<string, string>) => ({
    querySelector: (sel: string) => {
      const name = /name="([^"]+)"/.exec(sel)?.[1] ?? '';
      return name in tags ? { content: tags[name] } : null;
    },
  }) as unknown as Pick<Document, 'querySelector'>;

  it('reads the commit and the build time from the shell', () => {
    const doc = page({ 'lexi-build': 'd03b6a3', 'lexi-built-at': '2026-11-30T12:36:20.934Z' });
    expect(stampFrom(doc, 'lexi-build')).toBe('d03b6a3');
    expect(stampFrom(doc, 'lexi-built-at')).toBe('2026-11-30T12:36:20.934Z');
  });

  it('answers null for a missing or empty tag, and for no page at all', () => {
    expect(stampFrom(page({}), 'lexi-build')).toBeNull();
    expect(stampFrom(page({ 'lexi-build': '' }), 'lexi-build')).toBeNull();
    expect(stampFrom(undefined, 'lexi-build')).toBeNull();
  });

  it('falls back to "dev" under Node, where there is no page', () => {
    expect(BUILD.sha).toBe('dev');
  });
});

describe('buildLabel', () => {
  it('formats a build time day-first', () => {
    // 08/16 vs 16/08 is exactly the ambiguity a version stamp cannot afford.
    expect(buildLabel('2026-08-16T16:34:55.799Z')).toMatch(/16 Aug 2026/);
  });

  it('says "unknown" rather than rendering an Invalid Date', () => {
    expect(buildLabel('not a date')).toBe('unknown');
  });
});

describe('checkForUpdate', () => {
  it('reports current when the server is serving this build', async () => {
    serve({ sha: BUILD.sha, builtAt: BUILD.builtAt });
    expect(await checkForUpdate()).toEqual({ kind: 'current' });
  });

  it('reports stale, and names the build to expect', async () => {
    serve({ sha: 'abc1234', builtAt: '2026-08-16T18:00:00.000Z' });
    expect(await checkForUpdate()).toEqual({
      kind: 'stale', sha: 'abc1234', builtAt: '2026-08-16T18:00:00.000Z',
    });
  });

  it('bypasses every cache, or it would ask the stale worker what is fresh', async () => {
    const spy = vi.fn(async () => ({ ok: true, status: 200, json: async () => ({ sha: BUILD.sha }) }));
    globalThis.fetch = spy as unknown as typeof fetch;
    await checkForUpdate();
    const [url, init] = spy.mock.calls[0] as unknown as [string, RequestInit];
    expect(init.cache).toBe('no-store');
    expect(url).toMatch(/version\.json\?t=\d+/);   // and a cache-busting query
  });

  it('says it does not know rather than claiming current, when the server errors', async () => {
    serve({}, false, 502);
    const r = await checkForUpdate();
    expect(r.kind).toBe('unknown');
  });

  it('says it does not know when the response carries no version', async () => {
    serve({ nope: true });
    expect((await checkForUpdate()).kind).toBe('unknown');
  });

  it('says it does not know when the fetch throws', async () => {
    globalThis.fetch = vi.fn(async () => { throw new Error('network'); }) as unknown as typeof fetch;
    expect((await checkForUpdate()).kind).toBe('unknown');
  });

  it('names being offline as the reason, rather than a generic failure', async () => {
    vi.stubGlobal('navigator', { onLine: false });
    const r = await checkForUpdate();
    expect(r.kind).toBe('unknown');
    expect(r.kind === 'unknown' && r.why).toMatch(/offline/i);
  });
});

// A cache-first shell paints the *previous* build on the launch after a deploy.
// This is what closes that gap, and every test here is really one test: it must
// never be able to reload twice, because a reload loop on a phone is not a bug
// you can ask somebody to work around.
describe('reloadIfBuildMoved', () => {
  const stale = async () => ({ kind: 'stale', sha: 'abc1234', builtAt: '' }) as const;
  const current = async () => ({ kind: 'current' }) as const;
  const unknown = async () => ({ kind: 'unknown', why: 'offline' }) as const;

  function store(seed: Record<string, string> = {}) {
    const m = new Map(Object.entries(seed));
    return {
      getItem: (k: string) => m.get(k) ?? null,
      setItem: (k: string, v: string) => { m.set(k, v); },
      map: m,
    };
  }

  it('reloads once when the deployed sha has moved', async () => {
    let reloads = 0;
    const storage = store();
    const opts = { now: () => 100, storage, reload: () => { reloads++; }, check: stale };
    expect(await reloadIfBuildMoved(opts)).toBe('reloaded');
    expect(reloads).toBe(1);
    expect(storage.map.get(AUTORELOAD_KEY)).toBe('1');
  });

  // The flag is written *before* the reload for exactly this: if the worker's
  // background revalidate has not landed, the next load serves the same shell
  // and finds the same mismatch. It has to stop there.
  it('does not reload a second time when the shell is still the old one', async () => {
    let reloads = 0;
    const storage = store();
    const opts = { now: () => 100, storage, reload: () => { reloads++; }, check: stale };
    await reloadIfBuildMoved(opts);
    expect(await reloadIfBuildMoved(opts)).toBe('already-tried');
    expect(reloads).toBe(1);
  });

  it('leaves a session alone once the boot window has passed', async () => {
    let reloads = 0;
    expect(await reloadIfBuildMoved({
      now: () => 5001, storage: store(), reload: () => { reloads++; }, check: stale,
    })).toBe('in-session');
    expect(reloads).toBe(0);
  });

  it('does nothing when the build is current', async () => {
    let reloads = 0;
    expect(await reloadIfBuildMoved({
      now: () => 0, storage: store(), reload: () => { reloads++; }, check: current,
    })).toBe('current');
    expect(reloads).toBe(0);
  });

  // Offline, no stamp, a 500 — none of these are evidence that anything moved.
  it('does not reload on an inconclusive answer', async () => {
    let reloads = 0;
    expect(await reloadIfBuildMoved({
      now: () => 0, storage: store(), reload: () => { reloads++; }, check: unknown,
    })).toBe('unknown');
    expect(reloads).toBe(0);
  });

  // Private mode throws on sessionStorage. No guard means a possible loop, so a
  // throw has to mean "do nothing" rather than "carry on without the guard".
  it('refuses to reload when it cannot record that it did', async () => {
    let reloads = 0;
    const hostile = {
      getItem: () => null,
      setItem: () => { throw new DOMException('denied'); },
    };
    expect(await reloadIfBuildMoved({
      now: () => 0, storage: hostile, reload: () => { reloads++; }, check: stale,
    })).toBe('unknown');
    expect(reloads).toBe(0);
  });

  it('survives storage being absent entirely', async () => {
    let reloads = 0;
    expect(await reloadIfBuildMoved({
      now: () => 0, storage: null, reload: () => { reloads++; }, check: stale,
    })).toBe('reloaded');
    expect(reloads).toBe(1);
  });
});

// The first launch after 001f968 reloaded before the worker had stored the new
// shell, so it reloaded onto the old build (BACKLOG, course item 6). The reload now
// waits, inside the boot window, until a reload would open what was deployed.
describe('the reload waits for the new shell', () => {
  const stale = async () => ({ kind: 'stale', sha: 'abc1234', builtAt: '' }) as const;
  const shell = (sha: string) => `<!doctype html><head><meta charset="utf-8"><meta name="lexi-build" content="${sha}"><meta name="lexi-built-at" content="x"></head>`;

  it('reads the stamp out of a shell, and nothing out of a page without one', () => {
    expect(shellSha(shell('abc1234'))).toBe('abc1234');
    expect(shellSha('<meta content="abc1234" name="lexi-build">')).toBe('abc1234');
    expect(shellSha('<meta name="lexi-built-at" content="2026">')).toBeNull();
  });

  it('polls the cache until the shell carries the deployed sha', async () => {
    let t = 0, reads = 0;
    const ok = await shellReady('abc1234', {
      controlled: true, url: 'https://x/index.html', timeoutMs: 3000, intervalMs: 150,
      now: () => t, sleep: async (ms) => { t += ms; },
      match: async () => { reads++; return new Response(shell(reads < 4 ? 'old0000' : 'abc1234')); },
    });
    expect(ok).toBe(true);
    expect(reads).toBe(4);
  });

  it('gives up when the shell does not land in time', async () => {
    let t = 0;
    expect(await shellReady('abc1234', {
      controlled: true, url: 'https://x/index.html', timeoutMs: 600, intervalMs: 150,
      now: () => t, sleep: async (ms) => { t += ms; },
      match: async () => new Response(shell('old0000')),
    })).toBe(false);
  });

  it('does not wait when no worker serves the page: a reload goes to the network', async () => {
    let reads = 0;
    expect(await shellReady('abc1234', { controlled: false, match: async () => { reads++; return undefined; } })).toBe(true);
    expect(reads).toBe(0);
  });

  it('reloads once the shell is there, and not before', async () => {
    let reloads = 0;
    const seen: number[] = [];
    expect(await reloadIfBuildMoved({
      now: () => 1500, storage: null, reload: () => { reloads++; }, check: stale,
      ready: async (sha, within) => { seen.push(within); return sha === 'abc1234'; },
    })).toBe('reloaded');
    expect(reloads).toBe(1);
    expect(seen).toEqual([3500]); // what is left of the five-second window
  });

  it('skips a reload that would open the old shell, and leaves the guard unset', async () => {
    let reloads = 0;
    const m = new Map<string, string>();
    const storage = { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => { m.set(k, v); } };
    expect(await reloadIfBuildMoved({
      now: () => 1500, storage, reload: () => { reloads++; }, check: stale, ready: async () => false,
    })).toBe('shell-pending');
    expect(reloads).toBe(0);
    expect(m.has(AUTORELOAD_KEY)).toBe(false);
  });

  it('does not reload into a session the wait ran into', async () => {
    let reloads = 0, t = 1500;
    expect(await reloadIfBuildMoved({
      now: () => t, storage: null, reload: () => { reloads++; }, check: stale,
      ready: async () => { t = 5200; return true; },
    })).toBe('in-session');
    expect(reloads).toBe(0);
  });
});

// A Home Screen app is resumed for days and boots rarely (2026-12-27).
describe('reloadOnReturn', () => {
  const stale = async () => ({ kind: 'stale', sha: 'abc1234', builtAt: '' }) as const;
  function back(over: Partial<Parameters<typeof reloadOnReturn>[0]> = {}) {
    const m = new Map<string, string>();
    const reload = vi.fn(), fetchShell = vi.fn(), check = vi.fn(stale);
    const storage = { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => { m.set(k, v); } };
    const go = () => reloadOnReturn({ awayMs: AWAY_MS, resting: () => true, storage, reload, fetchShell, now: () => 0, check, ready: async () => true, ...over });
    return { go, reload, fetchShell, check, m };
  }

  it('asks for the new shell and reloads, once for a build', async () => {
    const b = back();
    expect(await b.go()).toBe('reloaded');
    expect(b.fetchShell).toHaveBeenCalledOnce();
    expect(b.m.get(RETURN_KEY)).toBe('abc1234');
    expect(await b.go()).toBe('already-tried');
    expect(b.reload).toHaveBeenCalledOnce();
  });

  it('does not even ask after a glance at another app', async () => {
    const b = back({ awayMs: AWAY_MS - 1 });
    expect(await b.go()).toBe('glance');
    expect(b.check).not.toHaveBeenCalled();
  });

  it('leaves a session alone, but has the new shell brought for the next return', async () => {
    const b = back({ resting: () => false });
    expect(await b.go()).toBe('in-session');
    expect(b.fetchShell).toHaveBeenCalledOnce();
    expect(b.reload).not.toHaveBeenCalled();
  });

  it('does not reload under a finger that landed during the wait', async () => {
    let resting = true;
    const b = back({ resting: () => resting, ready: async () => { resting = false; return true; } });
    expect(await b.go()).toBe('in-session');
    expect(b.reload).not.toHaveBeenCalled();
  });

  it('does not reload late, onto the old shell, or on no answer', async () => {
    let t = 0;
    const late = back({ now: () => t, ready: async () => { t = 5001; return true; } });
    expect(await late.go()).toBe('in-session');
    const pending = back({ ready: async () => false });
    expect(await pending.go()).toBe('shell-pending');
    const offline = back({ check: async () => ({ kind: 'unknown', why: 'offline' }) });
    expect(await offline.go()).toBe('unknown');
    for (const b of [late, pending, offline]) expect(b.reload).not.toHaveBeenCalled();
  });
});

// Two buttons that clear caches, and what each may take (2026-12-26).
describe('clearing the caches', () => {
  const O = 'https://lexi.test';
  const HELD = ['/', '/index.html', '/data/cards.pack.json', '/data/freq.json', '/data/detail/A1.json',
    '/data/lex/7.json', '/data/voice/A1/tag.mp3', '/assets/Kurs-abcdefgh.js'];
  function device(answers: boolean) {
    const files = new Set(HELD.map((p) => O + p));
    const reload = vi.fn(), unregister = vi.fn(async () => true), update = vi.fn(async () => undefined);
    const cache = { keys: async () => [...files].map((url) => ({ url })), delete: async (r: { url: string }) => files.delete(r.url) };
    vi.stubGlobal('caches', { keys: async () => ['lexi-v6'], open: async () => cache, delete: async () => { files.clear(); return true; } });
    vi.stubGlobal('navigator', { onLine: true, serviceWorker: { getRegistration: async () => ({ update }), getRegistrations: async () => [{ unregister }] } });
    vi.stubGlobal('location', { reload });
    vi.stubGlobal('fetch', async () => { if (!answers) throw new TypeError('offline'); return new Response('{}'); });
    return { left: () => [...files].map((f) => f.slice(O.length)), reload, unregister, update };
  }
  afterEach(() => { vi.unstubAllGlobals(); });

  it('Update now takes the shell and the boot files, and leaves what was downloaded', async () => {
    const d = device(true);
    await updateNow();
    expect(d.left()).toEqual(['/data/detail/A1.json', '/data/lex/7.json', '/data/voice/A1/tag.mp3', '/assets/Kurs-abcdefgh.js']);
    expect(d.unregister).not.toHaveBeenCalled();
    expect(d.reload).toHaveBeenCalledOnce();
  });

  it('a reset with no connection clears nothing: the cache is the only copy of the app', async () => {
    const d = device(false);
    expect(await resetCaches()).toBe(false);
    expect(d.left()).toHaveLength(HELD.length);
    expect(d.reload).not.toHaveBeenCalled();
  });

  it('a reset the server can follow clears everything', async () => {
    const d = device(true);
    expect(await resetCaches()).toBe(true);
    expect(d.left()).toEqual([]);
    expect(d.unregister).toHaveBeenCalledOnce();
    expect(d.reload).toHaveBeenCalledOnce();
  });
});
