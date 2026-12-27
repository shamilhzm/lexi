// The service worker, driven rather than read.
//
// `public/sw.js` is not imported by the app, so nothing type-checks it and
// nothing exercised it — it was four years of "looks right". It is also the one
// file in the repo that decides whether an installed app opens, so it gets the
// same treatment as the drills: a real scope, a real cache, a controlled
// `fetch`, and assertions about what happens rather than about what it says.
//
// The two properties under test are the two claims in BACKLOG B4:
//
//   1. **Nothing waits on the network.** The old handler was network-first with
//      a cache fallback, which only fires when `fetch` *rejects*. A slow link
//      does not reject — it hangs — so an app holding every byte it needs sat on
//      a white screen. The last test here runs the old handler beside the new
//      one against a `fetch` that never settles, because a guard nobody has seen
//      fail is not a guard.
//   2. **A warm launch writes nothing.** `/data/` re-`put` 5.79 MB into Cache
//      Storage on every load — zero wire bytes, since the HTTP cache answered,
//      but the copy happened anyway. The ETag says when a write is pointless.
import { describe, it, expect, beforeEach } from 'vitest';
import { readFileSync } from 'node:fs';

const SRC = readFileSync('public/sw.js', 'utf8');

/** Cache Storage, small enough to assert against. */
class FakeCache {
  store = new Map<string, Response>();
  puts: string[] = [];
  key(k: Request | string) { return typeof k === 'string' ? k : k.url; }
  async match(k: Request | string) { return this.store.get(this.key(k)); }
  async put(k: Request | string, v: Response) {
    this.puts.push(this.key(k));
    this.store.set(this.key(k), v);
  }
  async keys() { return [...this.store.keys()]; }
  /** Install's required precache. Wired to the harness's `fetch` by `load`. */
  addAll: (urls: string[]) => Promise<void> = async () => {};
}

type Handler = (e: FetchEventLike) => void;
interface FetchEventLike {
  request: Request;
  respondWith(p: Response | Promise<Response>): void;
  waitUntil(p: Promise<unknown>): void;
}

const ORIGIN = 'https://lexi.test';

function load(fetchImpl: (req: Request) => Promise<Response>) {
  const cache = new FakeCache();
  const handlers: Record<string, Handler[]> = {};
  const pending: Promise<unknown>[] = [];
  const fetches: string[] = [];

  const self = {
    location: { origin: ORIGIN },
    addEventListener: (t: string, h: Handler) => { (handlers[t] ??= []).push(h); },
    skipWaiting: () => Promise.resolve(),
    clients: { claim: () => Promise.resolve() },
  };
  const caches = {
    open: async () => cache,
    match: async (k: Request | string) => cache.match(k),
    keys: async () => ['lexi-v6'],
    delete: async () => true,
  };
  const wrappedFetch = (req: Request | string) => {
    const r = typeof req === 'string' ? new Request(req) : req;
    fetches.push(r.url);
    return fetchImpl(r);
  };
  const deletes: string[] = [];
  const del = async (k: Request | string) => {
    const key = typeof k === 'string' ? k : k.url;
    deletes.push(key);
    return cache.store.delete(key);
  };
  (cache as unknown as { delete: typeof del }).delete = del;
  cache.addAll = async (urls) => {
    for (const u of urls) cache.store.set(u, await wrappedFetch(new URL(u, `${ORIGIN}/`).href));
  };

  // eslint-disable-next-line no-new-func
  new Function('self', 'caches', 'fetch', SRC)(self, caches, wrappedFetch);

  /** Dispatch a fetch event and return whatever the worker answers with. */
  function request(url: string, init: { mode?: string; destination?: string } = {}) {
    const req = new Request(new URL(url, ORIGIN), { method: 'GET' });
    // `mode: 'navigate'` and `destination` cannot be set on a constructed
    // Request, so they are stamped on — the worker only ever reads them.
    Object.defineProperty(req, 'mode', { value: init.mode ?? 'no-cors' });
    Object.defineProperty(req, 'destination', { value: init.destination ?? '' });
    let answer: Promise<Response> | undefined;
    const event: FetchEventLike = {
      request: req,
      respondWith: (p) => { answer = Promise.resolve(p); },
      waitUntil: (p) => { pending.push(p); },
    };
    for (const h of handlers.fetch ?? []) h(event);
    return answer;
  }

  /** Let every `waitUntil` finish — the background revalidation. */
  // Looped: a `waitUntil` may itself call `waitUntil` (a new shell adopting its build).
  const settle = async () => { while (pending.length) await Promise.all(pending.splice(0)); };

  /** Dispatch `install` and wait for everything it asked to wait for. */
  async function install() {
    for (const h of handlers.install ?? []) {
      h({ waitUntil: (p: Promise<unknown>) => { pending.push(p); } } as unknown as FetchEventLike);
    }
    await settle();
  }

  /** What a page sends with `postMessage`. */
  async function message(data: unknown) {
    for (const h of handlers.message ?? []) {
      h({ data, waitUntil: (p: Promise<unknown>) => { pending.push(p); } } as unknown as FetchEventLike);
    }
    await settle();
  }

  return { cache, request, settle, install, message, fetches, deletes };
}

const body = (etag: string, text = 'x') =>
  new Response(text, { status: 200, headers: { ETag: etag } });

/** What an SPA server sends for a file it does not have: the shell, and a 200. */
const spaFallback = () => basic(new Response('<!doctype html><html>…', {
  status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8', ETag: '"shell"' },
}));

// `type` is read-only on a real Response and defaults to 'default' off the
// constructor; the worker refuses to cache anything that is not 'basic'.
function basic(res: Response) {
  Object.defineProperty(res, 'type', { value: 'basic' });
  return res;
}

describe('a warm launch writes nothing', () => {
  let sw: ReturnType<typeof load>;
  beforeEach(() => {
    sw = load(async () => basic(body('"same"')));
    sw.cache.store.set(`${ORIGIN}/data/detail/A1.json`, basic(body('"same"')));
    sw.cache.puts.length = 0;
  });

  it('serves the cached copy without waiting for the check', async () => {
    const res = await sw.request('/data/detail/A1.json');
    expect(await res!.text()).toBe('x');
    // Answered before the revalidation has even been allowed to run.
    expect(sw.cache.puts).toEqual([]);
  });

  it('skips the write when the ETag is unchanged', async () => {
    await sw.request('/data/detail/A1.json');
    await sw.settle();
    expect(sw.fetches).toEqual([`${ORIGIN}/data/detail/A1.json`]);
    expect(sw.cache.puts).toEqual([]);
  });

  it('writes exactly once when the ETag moves', async () => {
    const moved = load(async () => basic(body('"new"', 'fresh')));
    moved.cache.store.set(`${ORIGIN}/data/detail/A1.json`, basic(body('"old"')));
    moved.cache.puts.length = 0;
    await moved.request('/data/detail/A1.json');
    await moved.settle();
    expect(moved.cache.puts).toEqual([`${ORIGIN}/data/detail/A1.json`]);
    expect(await (await moved.cache.match(`${ORIGIN}/data/detail/A1.json`))!.text()).toBe('fresh');
  });

  it('never overwrites a good copy with a server error', async () => {
    const broken = load(async () => basic(new Response('nope', { status: 503 })));
    broken.cache.store.set(`${ORIGIN}/data/detail/A1.json`, basic(body('"good"', 'keep')));
    broken.cache.puts.length = 0;
    await broken.request('/data/detail/A1.json');
    await broken.settle();
    expect(broken.cache.puts).toEqual([]);
    expect(await (await broken.cache.match(`${ORIGIN}/data/detail/A1.json`))!.text()).toBe('keep');
  });
});

describe('a resumed page asking for the new shell', () => {
  it('stores the boot files first and the shell last', async () => {
    const sw = load(async () => basic(body('"new"', 'fresh')));
    sw.cache.store.set('./index.html', basic(body('"old"', 'shell')));
    await sw.message({ type: 'fetch-shell' });
    expect(sw.cache.puts.at(-1)).toBe('./index.html');
    expect(sw.cache.puts).toContain(`${ORIGIN}/data/cards.pack.json`);
    expect(await (await sw.cache.match('./index.html'))!.text()).toBe('fresh');
  });

  it('keeps what it has when there is no connection, and ignores other messages', async () => {
    const sw = load(async () => { throw new TypeError('offline'); });
    sw.cache.store.set('./index.html', basic(body('"old"', 'shell')));
    await sw.message({ type: 'fetch-shell' });
    await sw.message('hello');
    expect(sw.cache.puts).toEqual([]);
  });
});

describe('the shell', () => {
  it('answers every route from one entry', async () => {
    const sw = load(async () => basic(body('"same"')));
    sw.cache.store.set('./index.html', basic(body('"same"', 'shell')));
    const res = await sw.request('/', { mode: 'navigate' });
    expect(await res!.text()).toBe('shell');
    // Not one cache entry per route: the SPA has exactly one document.
    await sw.settle();
    expect(await sw.cache.keys()).toEqual(['./index.html']);
  });

  it('leaves the build stamp alone so it can never be answered stale', async () => {
    const sw = load(async () => basic(body('"same"')));
    expect(sw.request('/version.json')).toBeUndefined();
  });

  it('does not revalidate a hashed asset it already holds', async () => {
    const sw = load(async () => basic(body('"same"')));
    sw.cache.store.set(`${ORIGIN}/assets/index-abc123.js`, basic(body('"same"', 'js')));
    const res = await sw.request('/assets/index-abc123.js');
    expect(await res!.text()).toBe('js');
    await sw.settle();
    // The filename is the version. There is nothing to check.
    expect(sw.fetches).toEqual([]);
  });

  it('ignores cross-origin requests entirely', async () => {
    const sw = load(async () => basic(body('"same"')));
    expect(sw.request('https://cdn.example.com/voice.mp3')).toBeUndefined();
  });
});

// The property the rewrite exists for, proved by running the thing it replaced.
describe('nothing waits on the network', () => {
  /** A `fetch` that neither resolves nor rejects — a slow link, not a dead one. */
  const hangs = () => new Promise<Response>(() => {});

  /** Did `p` settle within a few microtasks? */
  async function settledFast(p: Promise<unknown> | undefined) {
    if (!p) return false;
    let done = false;
    void p.then(() => { done = true; });
    for (let i = 0; i < 20; i++) await Promise.resolve();
    return done;
  }

  it('serves the shell while the network hangs', async () => {
    const sw = load(hangs);
    sw.cache.store.set('./index.html', basic(body('"e"', 'shell')));
    expect(await settledFast(sw.request('/', { mode: 'navigate' }))).toBe(true);
  });

  it('serves the lexicon while the network hangs', async () => {
    const sw = load(hangs);
    sw.cache.store.set(`${ORIGIN}/data/cards.json`, basic(body('"e"', 'cards')));
    expect(await settledFast(sw.request('/data/cards.json'))).toBe(true);
  });

  // The defect, injected. This is the handler that shipped, and it fails the two
  // tests above — the fallback is on `.catch`, and a hang is not a rejection.
  it('and the strategy it replaced does not', async () => {
    const cache = new Map([['./index.html', basic(body('"e"', 'shell'))]]);
    const old = (): Promise<Response> =>
      hangs().catch(() => cache.get('./index.html')!);
    expect(await settledFast(old())).toBe(false);
  });
});

// The app bricked itself, once, and this is the shape of it.
//
// An SPA server answers everything with `index.html` and a 200 — that is how
// `/#/session` works — so a request for a hashed asset that is no longer on the
// server comes back as a *successful HTML page*. Cached, it is permanent: found
// on a rebuilt `dist/` with `<!doctype html>` sitting in Cache Storage under
// `/assets/index-D1_oJJIa.js`, `content-type: text/html`, and the module loader
// refusing it on MIME grounds every launch. Nothing could recover, because the
// code that recovers is the code that would not load.
//
// It was cacheable before the cache-first rewrite too. What changed is that the
// shell used to be fetched fresh every launch, so the next `index.html` named
// different hashes and walked around the poisoned entry by accident. Cache-first
// removed the accident, so the check has to be deliberate.
describe('an SPA fallback is never mistaken for an asset', () => {
  const JS = `${ORIGIN}/assets/index-abc123.js`;

  it('refuses to cache HTML returned for a script', async () => {
    const sw = load(async () => spaFallback());
    const res = await sw.request('/assets/index-abc123.js', { destination: 'script' });
    expect(res!.status).toBe(404);
    expect(sw.cache.puts).toEqual([]);
  });

  // Without this the shell keeps naming the same missing file, for ever.
  it('drops the shell that named the missing file', async () => {
    const sw = load(async () => spaFallback());
    sw.cache.store.set('./index.html', basic(body('"old"', 'stale shell')));
    await sw.request('/assets/index-abc123.js', { destination: 'script' });
    expect(sw.deletes).toContain('./index.html');
  });

  // The state the app was actually found in: poison already in the cache.
  it('heals a poisoned entry that is already cached', async () => {
    const sw = load(async () => basic(body('"good"', 'real js')));
    sw.cache.store.set(JS, spaFallback());
    sw.cache.store.set('./index.html', basic(body('"old"', 'stale shell')));
    const res = await sw.request('/assets/index-abc123.js', { destination: 'script' });
    expect(await res!.text()).toBe('real js');
    expect(sw.deletes).toContain(JS);
    expect(sw.deletes).toContain('./index.html');
  });

  // The navigation *is* HTML. Nothing here may touch it.
  it('leaves the document alone', async () => {
    const sw = load(async () => spaFallback());
    sw.cache.store.set('./index.html', basic(body('"e"', 'shell')));
    const res = await sw.request('/', { mode: 'navigate', destination: 'document' });
    expect(await res!.text()).toBe('shell');
    expect(sw.deletes).toEqual([]);
  });

  it('still serves and caches a real asset', async () => {
    const sw = load(async () => basic(body('"js"', 'real js')));
    const res = await sw.request('/assets/index-abc123.js', { destination: 'script' });
    expect(await res!.text()).toBe('real js');
    await sw.settle();
    expect(sw.cache.puts).toEqual([JS]);
  });
});

// Two gaps found in the panel review (2026-09-25), both about which build the
// cache holds. *The first offline launch*: the worker registers after the first
// visit has fetched its bundle, so the cache held a shell and nothing it named.
// *A cache that only grows*: `CACHE` is never bumped and hashed files never
// expire, so every build a learner ever opened stayed on their phone.
describe('the cache holds one build, and all of it', () => {
  const SHELL = (js: string, css: string) =>
    `<!doctype html><script type="module" crossorigin src="/assets/${js}"></script>` +
    `<link rel="stylesheet" crossorigin href="/assets/${css}">`;
  // The paper grain is the real stylesheet's trap: an SVG in a data URI whose own
  // `url(%23n)` resolves to `assets/%23n`, a file that does not exist.
  const CSS = 'body{font-family:x}@font-face{src:url(/assets/bricolage-grotesque-var-DihXLNYH.woff2)}' +
    `.grain{background:url("data:image/svg+xml,%3Csvg%3E%3Cfilter id='n'/%3E%3Crect filter='url(%23n)'/%3E%3C/svg%3E")}`;
  const ENTRY = 'import("./Settings-zumihNS4.js");const d=["assets/ArticleLayer-D5ZsCXgN.js"];';

  /** A server holding one build: its shell, entry, stylesheet, font and data. */
  function server(files: Record<string, string>, etag = '"b2"') {
    return async (req: Request) => {
      const path = new URL(req.url).pathname;
      const key = path === '/' || path === '/index.html' ? 'shell' : path;
      if (!(key in files)) return basic(new Response('', { status: 404 }));
      const type = key === 'shell' ? 'text/html' : path.endsWith('.css') ? 'text/css' : 'text/javascript';
      return basic(new Response(files[key], { status: 200, headers: { ETag: etag, 'Content-Type': type } }));
    };
  }
  const BUILD_2 = {
    shell: SHELL('index-NEWentry.js', 'index-NEWstyle.css'),
    '/assets/index-NEWentry.js': ENTRY,
    '/assets/index-NEWstyle.css': CSS,
    '/assets/bricolage-grotesque-var-DihXLNYH.woff2': 'font',
    '/data/cards.pack.json': '{}', '/data/sectors.json': '[]', '/data/freq.json': '{}',
  };

  it('install keeps what the shell needs to paint — script, style, the fonts it names, the lexicon', async () => {
    const sw = load(server(BUILD_2));
    await sw.install();
    const keys = await sw.cache.keys();
    for (const f of ['/assets/index-NEWentry.js', '/assets/index-NEWstyle.css',
      '/assets/bricolage-grotesque-var-DihXLNYH.woff2', '/data/cards.pack.json', '/data/sectors.json', '/data/freq.json']) {
      expect(keys).toContain(`${ORIGIN}${f}`);
    }
    // Lazy chunks are named but never fetched ahead, but for the rooms the bar always
    // shows (below), and a data URI names no file.
    expect(sw.fetches).not.toContain(`${ORIGIN}/assets/ArticleLayer-D5ZsCXgN.js`);
    expect(sw.fetches.filter((u) => u.includes('%23'))).toEqual([]);
  });

  // A learner who installed Lexi, opened the feed and went offline met an error on
  // Kurs, on Prüfung and on the page that holds their backup (2026-12-26).
  it('install keeps the rooms the bar shows, with what they cannot run without, and not their contents', async () => {
    const sw = load(server({
      ...BUILD_2,
      '/assets/index-NEWentry.js': 'const d=["assets/Kurs-NEWkurs1.js","assets/text-NEWtext1.js","assets/text-NEWtext1.css","assets/Exam-NEWexam1.js","assets/films-NEWfilms.js"];import("./Settings-zumihNS4.js")',
      '/assets/Kurs-NEWkurs1.js': 'import{a}from"./index-NEWentry.js";import{t}from"./text-NEWtext1.js";const c=()=>import("./a1-CHAPTER1.js")',
      '/assets/text-NEWtext1.js': 't', '/assets/text-NEWtext1.css': '.t{}',
      '/assets/Exam-NEWexam1.js': 'x', '/assets/Settings-zumihNS4.js': 's',
      '/assets/a1-CHAPTER1.js': 'chapter', '/assets/films-NEWfilms.js': 'films',
    }));
    await sw.install();
    const keys = await sw.cache.keys();
    for (const f of ['Kurs-NEWkurs1.js', 'text-NEWtext1.js', 'text-NEWtext1.css', 'Exam-NEWexam1.js', 'Settings-zumihNS4.js']) {
      expect(keys).toContain(`${ORIGIN}/assets/${f}`);
    }
    for (const f of ['a1-CHAPTER1.js', 'films-NEWfilms.js']) expect(keys).not.toContain(`${ORIGIN}/assets/${f}`);
  });

  it('an extra that cannot be fetched never fails the install', async () => {
    const { '/data/freq.json': _gone, ...partial } = BUILD_2;
    void _gone;
    const sw = load(server(partial));
    await expect(sw.install()).resolves.toBeUndefined();
    expect(await sw.cache.keys()).toContain('./index.html');
    expect(await sw.cache.keys()).not.toContain(`${ORIGIN}/data/freq.json`);
  });

  it('a new shell drops the old build and keeps what the new one can still ask for', async () => {
    const sw = load(server(BUILD_2));
    sw.cache.store.set('./index.html', basic(new Response(SHELL('index-OLDentry.js', 'index-OLDstyle.css'),
      { headers: { ETag: '"b1"', 'Content-Type': 'text/html' } })));
    for (const f of ['index-OLDentry.js', 'index-OLDstyle.css', 'Settings-OLDchunk.js',
      'Settings-zumihNS4.js', 'bricolage-grotesque-var-DihXLNYH.woff2']) {
      sw.cache.store.set(`${ORIGIN}/assets/${f}`, basic(body('"x"')));
    }
    await sw.request('/', { mode: 'navigate' });
    await sw.settle();
    const assets = (await sw.cache.keys()).filter((k) => k.includes('/assets/'));
    expect(assets.sort()).toEqual([
      `${ORIGIN}/assets/Settings-zumihNS4.js`,        // named by the new entry: kept
      `${ORIGIN}/assets/bricolage-grotesque-var-DihXLNYH.woff2`, // named by the new stylesheet: kept
      `${ORIGIN}/assets/index-NEWentry.js`,           // the new boot set: fetched
      `${ORIGIN}/assets/index-NEWstyle.css`,
    ].sort());
  });

  // The course names its chapters and films from its own chunk, not the entry
  // (`stories/load.ts`, `films/load.ts`). A deploy that changed neither must not
  // take them from a learner who read them online and opens them offline.
  it('a chunk named only by a cached chunk survives a new shell, and is never fetched ahead', async () => {
    const build = { ...BUILD_2, '/assets/index-NEWentry.js': 'import("./Kurs-CRUQpwuC.js");' };
    const sw = load(server(build));
    sw.cache.store.set('./index.html', basic(new Response(SHELL('index-OLDentry.js', 'index-OLDstyle.css'),
      { headers: { ETag: '"b1"', 'Content-Type': 'text/html' } })));
    const js = (text: string) => basic(new Response(text, { headers: { 'Content-Type': 'text/javascript' } }));
    sw.cache.store.set(`${ORIGIN}/assets/Kurs-CRUQpwuC.js`, js('import("./a1-Q_uws24X.js");import("./films-DBcSYUID.js");import("./c2-B191QFDg.js")'));
    sw.cache.store.set(`${ORIGIN}/assets/a1-Q_uws24X.js`, js('export const A1=[]'));
    sw.cache.store.set(`${ORIGIN}/assets/films-DBcSYUID.js`, js('export const FILMS=[]'));
    sw.cache.store.set(`${ORIGIN}/assets/a1-OLDchunk1.js`, js('export const A1=[]'));
    await sw.request('/', { mode: 'navigate' });
    await sw.settle();
    const assets = (await sw.cache.keys()).filter((k) => k.includes('/assets/'));
    expect(assets).toContain(`${ORIGIN}/assets/a1-Q_uws24X.js`);
    expect(assets).toContain(`${ORIGIN}/assets/films-DBcSYUID.js`);
    expect(assets).not.toContain(`${ORIGIN}/assets/a1-OLDchunk1.js`);
    // c2 was named but never cached: it stays unfetched.
    expect(sw.fetches).not.toContain(`${ORIGIN}/assets/c2-B191QFDg.js`);
  });

  // What the test above missed (LESSONS, *A fixture that keeps a name proves nothing
  // about a deploy*): a real deploy renames the entry *and* Kurs, because the build
  // stamp is compiled into the entry and Kurs imports it. The chapters keep their
  // names, but the one file that names them is the new Kurs, which nobody holds yet.
  const js = (text: string) => basic(new Response(text, { headers: { 'Content-Type': 'text/javascript' } }));
  const DEPLOY = {
    ...BUILD_2,
    '/assets/index-NEWentry.js': 'import("./Kurs-NEWkurs1.js");import("./Settings-zumihNS4.js");' +
      'import("./Tuer-NEWtuer1.js");import("./Tuer-NEWtuer2.js");import("./index-NEWlazy1.js");',
    '/assets/Kurs-NEWkurs1.js': 'import("./a1-Q_uws24X.js");import("./a2-NEWa2xxx.js");' +
      'import("./films-DBcSYUID.js");import("./c2-B191QFDg.js");',
    '/assets/a1-Q_uws24X.js': 'export const A1=[]',
    '/assets/a2-NEWa2xxx.js': 'export const A2=[]',
    '/assets/films-DBcSYUID.js': 'export const FILMS=[]',
    '/assets/c2-B191QFDg.js': 'export const C2=[]',
    '/assets/Settings-zumihNS4.js': '', '/assets/index-NEWlazy1.js': '',
    '/assets/Tuer-NEWtuer1.js': '', '/assets/Tuer-NEWtuer2.js': '',
  };
  /** A learner on the outgoing build: its boot set and font, plus whatever else they opened. */
  function learner(sw: ReturnType<typeof load>, opened: Record<string, string>) {
    sw.cache.store.set('./index.html', basic(new Response(SHELL('index-OLDentry.js', 'index-OLDstyle.css'),
      { headers: { ETag: '"b1"', 'Content-Type': 'text/html' } })));
    const files = { 'index-OLDentry.js': 'import("./Kurs-OLDkurs1.js");import("./Tuer-OLDtuer1.js")',
      'index-OLDstyle.css': CSS, 'bricolage-grotesque-var-DihXLNYH.woff2': 'font', ...opened };
    for (const [f, text] of Object.entries(files)) sw.cache.store.set(`${ORIGIN}/assets/${f}`, js(text));
  }
  const COURSE = {
    'Kurs-OLDkurs1.js': 'import("./a1-Q_uws24X.js");import("./a2-OLDa2xxx.js");import("./films-DBcSYUID.js")',
    'a1-Q_uws24X.js': 'export const A1=[]', 'a2-OLDa2xxx.js': 'export const A2=[]', 'films-DBcSYUID.js': 'export const FILMS=[]',
  };
  const names = (urls: string[]) => urls.filter((u) => u.includes('/assets/')).map((u) => u.split('/assets/')[1]).sort();

  it('a deploy that renames Kurs fetches the new Kurs and the changed chapter, and keeps the rest of the course', async () => {
    const sw = load(server(DEPLOY));
    learner(sw, COURSE);
    await sw.request('/', { mode: 'navigate' });
    await sw.settle();
    expect(names(await sw.cache.keys())).toEqual(names([
      'index-NEWentry.js', 'index-NEWstyle.css', 'bricolage-grotesque-var-DihXLNYH.woff2',
      'Kurs-NEWkurs1.js', 'a1-Q_uws24X.js', 'a2-NEWa2xxx.js', 'films-DBcSYUID.js',
    ].map((f) => `${ORIGIN}/assets/${f}`)));
    // Fetched: the boot set, the renamed Kurs, the changed chapter. Not c2, which the
    // learner never held, nor Settings, which they never opened.
    expect(names(sw.fetches)).toEqual(names([
      'index-NEWentry.js', 'index-NEWstyle.css', 'Kurs-NEWkurs1.js', 'a2-NEWa2xxx.js',
    ].map((f) => `${ORIGIN}/assets/${f}`)));
  });

  it('a learner who never opened the course is sent none of it', async () => {
    const sw = load(server(DEPLOY));
    learner(sw, {});
    await sw.request('/', { mode: 'navigate' });
    await sw.settle();
    expect(names(sw.fetches)).toEqual(names([`${ORIGIN}/assets/index-NEWentry.js`, `${ORIGIN}/assets/index-NEWstyle.css`]));
  });

  // `index.js` had one copy, the old entry, and the new entry fills it: the lazy
  // `index-NEWlazy1.js` is not fetched on its account. `Tuer.js` had one copy and the
  // new build names two, so which replaces it cannot be told, and neither is fetched.
  it('a stem keeps as many copies as it had, and guesses at none', async () => {
    const sw = load(server(DEPLOY));
    learner(sw, { 'Tuer-OLDtuer1.js': 'export const T=1' });
    await sw.request('/', { mode: 'navigate' });
    await sw.settle();
    expect(names(sw.fetches)).toEqual(names([`${ORIGIN}/assets/index-NEWentry.js`, `${ORIGIN}/assets/index-NEWstyle.css`]));
  });

  // The connection drops between the shell and the new Kurs. Pruning now would take
  // the course from a learner at the moment they are about to be offline.
  it('an adopt that cannot fetch a replacement deletes nothing', async () => {
    const { '/assets/Kurs-NEWkurs1.js': _missing, ...partial } = DEPLOY;
    void _missing;
    const sw = load(server(partial));
    learner(sw, COURSE);
    await sw.request('/', { mode: 'navigate' });
    await sw.settle();
    expect(sw.deletes).toEqual([]);
    const held = names(await sw.cache.keys());
    for (const f of Object.keys(COURSE)) expect(held).toContain(f);
    expect(held).toContain('index-NEWentry.js');
  });

  it('an unchanged shell prunes nothing', async () => {
    const sw = load(server(BUILD_2, '"same"'));
    sw.cache.store.set('./index.html', basic(new Response(BUILD_2.shell, { headers: { ETag: '"same"' } })));
    sw.cache.store.set(`${ORIGIN}/assets/index-OLDentry.js`, basic(body('"x"')));
    await sw.request('/', { mode: 'navigate' });
    await sw.settle();
    expect(sw.deletes).toEqual([]);
  });

  // A page that outlived a deploy asks for a chunk of its own build, and Vercel
  // answers with a real 404 — not the SPA fallback handled above. Unless the cached
  // shell goes too, `main.tsx`'s one-shot reload lands on the same build and fails
  // the same way.
  it('a hashed file the server no longer has drops the shell that named it', async () => {
    const sw = load(server(BUILD_2));
    sw.cache.store.set('./index.html', basic(body('"b1"', 'old shell')));
    const res = await sw.request('/assets/Settings-OLDchunk.js', { destination: 'script' });
    expect(res!.status).toBe(404);
    expect(sw.deletes).toContain('./index.html');
  });

  it('a stray 404 elsewhere leaves the shell alone', async () => {
    const sw = load(server(BUILD_2));
    sw.cache.store.set('./index.html', basic(body('"b1"', 'shell')));
    await sw.request('/favicon.ico', { destination: 'image' });
    expect(sw.deletes).not.toContain('./index.html');
  });
});

// The static legal page is a second document. Answering it with the shell hid it
// from every installed app, and the revalidation then stored it *as* the shell.
describe('a page that is not the app', () => {
  it('is served as itself, and never overwrites the shell', async () => {
    const sw = load(async () => basic(body('"legal"', 'legal page')));
    sw.cache.store.set('./index.html', basic(body('"same"', 'shell')));
    const res = await sw.request('/legal.html', { mode: 'navigate' });
    expect(await res!.text()).toBe('legal page');
    await sw.settle();
    expect(await (await sw.cache.match('./index.html'))!.text()).toBe('shell');
  });

  // `/wort/band` has no extension, so the `.html` test alone would call it the app,
  // and an installed learner tapping a search result would be shown the feed.
  it('serves a word page as itself, with or without its extension', async () => {
    for (const path of ['/wort/band', '/wort/band.html', '/lexi/wort/m%C3%A4dchen', '/about', '/about.html', '/lexi/about.html']) {
      const sw = load(async () => basic(body('"page"', 'word page')));
      sw.cache.store.set('./index.html', basic(body('"same"', 'shell')));
      expect(await (await sw.request(path, { mode: 'navigate' }))!.text()).toBe('word page');
      await sw.settle();
      expect(await (await sw.cache.match('./index.html'))!.text()).toBe('shell');
    }
  });

  it('still answers the app’s own routes from the shell', async () => {
    const sw = load(async () => basic(body('"same"')));
    for (const path of ['/', '/index.html', '/lexi/']) {
      // A fresh body each time: a Response can be read once.
      sw.cache.store.set('./index.html', basic(body('"same"', 'shell')));
      expect(await (await sw.request(path, { mode: 'navigate' }))!.text()).toBe('shell');
    }
  });
});
