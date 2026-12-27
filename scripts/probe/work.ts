// Where the time goes when Lexi works, and whose code it is.
//
//   npx vite build --minify false --sourcemap --outDir /tmp/now
//   node scripts/probe/work.ts /tmp/now [<another such build>]      (about a minute)
//
// It opens the build in Chromium on an iPhone 13's viewport with the CPU slowed four times,
// as a B2 learner with 1,600 words in review, profiles what a learner does most, and maps
// every sample back to its source file. `ours` is Lexi's own TypeScript; `libraries` is
// React, Motion and the rest; `browser` is layout, painting, storage, JSON and garbage
// collection. That split is what `docs/LANGUAGE.md` rests on: only `ours` could be written
// in another language. Two builds are taken in turn. The times are one machine's, not a phone's.
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join } from 'node:path';
import { createRequire } from 'node:module';
import { chromium, devices, type Page } from 'playwright';

const { TraceMap, originalPositionFor } = createRequire(import.meta.url)('@jridgewell/trace-mapping');
const ROOTS = process.argv.slice(2);
if (!ROOTS.length) { console.error('usage: node scripts/probe/work.ts <unminified build with source maps> [<another>]'); process.exit(2); }
const ROUNDS = 3;
const TYPES: Record<string, string> = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };

const browser = await chromium.launch();
const { defaultBrowserType: _, ...phone } = devices['iPhone 13'];

async function open(root: string) {
  const base = /src="([^"]*\/)assets\//.exec(readFileSync(join(root, 'index.html'), 'utf8'))![1];
  const server = createServer((req, res) => {
    const path = decodeURIComponent((req.url ?? '/').split('?')[0]).replace(base, '/');
    const file = join(root, path === '/' ? 'index.html' : path);
    if (!existsSync(file) || statSync(file).isDirectory()) { res.writeHead(404).end(); return; }
    res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' }).end(readFileSync(file));
  });
  await new Promise<void>((r) => server.listen(0, r));
  const url = `http://localhost:${(server.address() as { port: number }).port}${base}`;
  const ctx = await browser.newContext({ ...phone, serviceWorkers: 'block' });
  // The learner: the app makes its own database, and then a page without the app fills it.
  const page = await ctx.newPage();
  await page.goto(url);
  await page.getByRole('button', { name: 'Look up a word' }).waitFor({ state: 'attached' });
  await page.goto(`${url}legal.html`);
  const ids = (JSON.parse(readFileSync(join(root, 'data/cards.json'), 'utf8')) as { id: string; level: string; kind: string }[])
    .filter((c) => c.kind === 'word' && ['A2', 'B1', 'B2'].includes(c.level)).slice(0, 1600).map((c) => c.id);
  await page.evaluate((ids) => new Promise<void>((ok) => {
    const day = 86_400_000, now = Date.now();
    const cards = Object.fromEntries(ids.map((id, i) => [id, {
      due: new Date(now + ((i % 60) - 2) * day).toISOString(), stability: 40, difficulty: 5.2, elapsed_days: 10,
      scheduled_days: 40, reps: 6, lapses: 0, learning_steps: 0, state: 2, last_review: new Date(now - 10 * day).toISOString(),
    }]));
    localStorage.setItem('lexi.onboarded.v1', '1');
    localStorage.setItem('lexi.hints.v1', JSON.stringify(['feed', 'session', 'themen', 'progress']));
    localStorage.setItem('lexi.placement.v1', 'B2');
    localStorage.setItem('lexi.levels.v1', JSON.stringify(['A2', 'B1', 'B2']));
    const o = indexedDB.open('lexi');
    o.onsuccess = () => {
      const t = o.result.transaction('kv', 'readwrite');
      t.objectStore('kv').put(cards, 'lexi.cards.v1');
      t.oncomplete = () => { o.result.close(); ok(); };
    };
  }), ids);
  await page.close();

  const maps = new Map<string, unknown>();
  const whose = (f: { functionName: string; url: string; lineNumber: number; columnNumber: number }) => {
    if (f.functionName === '(idle)' || f.functionName === '(root)') return null;
    const name = f.url.split('/').pop()!, map = join(root, 'assets', `${name}.map`);
    if (!f.url || !existsSync(map)) return 'browser';
    if (!maps.has(name)) maps.set(name, new TraceMap(readFileSync(map, 'utf8')));
    const { source } = originalPositionFor(maps.get(name), { line: f.lineNumber + 1, column: f.columnNumber });
    return !source || source.includes('node_modules') ? 'libraries' : 'ours';
  };
  return { root, server, url, ctx, whose };
}
type Build = Awaited<ReturnType<typeof open>>;
const builds: Build[] = [];
for (const root of ROOTS) builds.push(await open(root));

const ready = (p: Page) => p.getByRole('button', { name: 'Look up a word' }).waitFor({ state: 'attached' });
const settle = async (p: Page, url: string) => { await p.goto(url); await ready(p); await p.waitForTimeout(1500); };
const room = (hash: string) => async (p: Page) => { await p.evaluate((h) => { location.hash = h; }, hash); await p.waitForTimeout(1200); };
const ACTS: [string, boolean, (p: Page, url: string) => Promise<void>][] = [
  ['launch', false, async (p, url) => { await p.goto(url); await ready(p); await p.waitForTimeout(1000); }],
  ['open Üben', true, room('#/session')],
  ['open the course', true, room('#/kurs')],
  ['open Fortschritt', true, room('#/progress')],
  ['first search', true, async (p) => {
    await p.getByRole('button', { name: 'Look up a word' }).click();
    await p.keyboard.type('Wohn', { delay: 150 });
    await p.waitForTimeout(500);
  }],
];

const median = (xs: number[]) => Math.round([...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)]);
console.log(`${''.padEnd(18)} ${''.padEnd(22)}    ours  libraries  browser   (ms of work, CPU slowed 4x, median of ${ROUNDS})`);
for (const [what, warm, act] of ACTS) {
  const got = new Map(builds.map((b) => [b, { ours: [] as number[], libraries: [] as number[], browser: [] as number[] }]));
  for (let i = 0; i < ROUNDS; i++) for (const b of i % 2 ? [...builds].reverse() : builds) {
    const page = await b.ctx.newPage(), cdp = await b.ctx.newCDPSession(page);
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    if (warm) await settle(page, b.url);
    await cdp.send('Profiler.enable');
    await cdp.send('Profiler.setSamplingInterval', { interval: 500 });
    await cdp.send('Profiler.start');
    await act(page, b.url);
    const { profile } = await cdp.send('Profiler.stop');
    const node = new Map(profile.nodes.map((n) => [n.id, b.whose(n.callFrame)]));
    const sum = { ours: 0, libraries: 0, browser: 0 };
    profile.samples!.forEach((id, k) => { const w = node.get(id); if (w) sum[w] += profile.timeDeltas![k] / 1000; });
    for (const k of ['ours', 'libraries', 'browser'] as const) got.get(b)![k].push(sum[k]);
    await page.close();
  }
  for (const [b, g] of got) console.log(`${what.padEnd(18)} ${b.root.padEnd(22)} ${String(median(g.ours)).padStart(7)} ${String(median(g.libraries)).padStart(10)} ${String(median(g.browser)).padStart(8)}`);
}
await browser.close();
for (const b of builds) b.server.close();
process.exit(0);
