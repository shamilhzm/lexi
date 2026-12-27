// How long a launch takes, and what is left of Lexi without a connection.
//
//   node scripts/probe/launch.ts <dist> [<another dist>]          (a minute each)
//
// It serves the build the way Vercel does (Brotli, ETags, real 404s) over a connection it
// slows itself, because the browser's own throttling leaves the service worker out, and
// the worker is half of what is being measured. Then, in Chromium on an iPhone 13's
// viewport with the CPU slowed four times: five first visits on each connection, five
// launches with everything cached, and every tab with the server gone after one visit.
//
// Give it two builds to compare them. It takes them in turn, because the same build measured
// ten minutes apart differed by more than some of the changes this was written for
// (2026-12-26). The times are one machine's, not a phone's. Playwright is not a
// dependency of Lexi: it has to be on the machine, found through NODE_PATH.
import { createServer, type ServerResponse } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { extname, join } from 'node:path';
import { brotliCompressSync, constants } from 'node:zlib';

const ROOTS = process.argv.length > 2 ? process.argv.slice(2) : ['dist'];
const { chromium, devices } = createRequire(import.meta.url)('playwright');
const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2',
};
/** Bytes a second, and the wait before the first of them. Null: as fast as it goes. */
const NETS = { 'slow 4G': { bps: 200_000, rtt: 150 }, 'fast 4G': { bps: 1_120_000, rtt: 60 } };
let net: { bps: number; rtt: number } | null = null;

// One connection's worth of bandwidth, shared by whatever is in flight.
const sending: { res: ServerResponse; body: Buffer; at: number }[] = [];
let last = performance.now();
setInterval(() => {
  const now = performance.now();
  let left = Math.floor(((now - last) * (net?.bps ?? 0)) / 1000);
  last = now;
  while (left > 0 && sending.length) {
    const share = Math.max(256, Math.ceil(left / sending.length));
    for (const s of [...sending]) {
      const n = Math.min(share, s.body.length - s.at, left);
      if (n <= 0) break;
      s.res.write(s.body.subarray(s.at, s.at + n));
      s.at += n; left -= n;
      if (s.at >= s.body.length) { s.res.end(); sending.splice(sending.indexOf(s), 1); }
    }
  }
}, 8).unref();

const files = new Map<string, { body: Buffer; head: Record<string, string> }>();
function file(root: string, path: string) {
  const known = files.get(root + path);
  if (known) return known;
  const full = join(root, path);
  if (!existsSync(full) || statSync(full).isDirectory()) return null;
  const raw = readFileSync(full), ext = extname(full), br = !/woff2|png|mp3|jpg/.test(ext);
  const made = {
    body: br ? brotliCompressSync(raw, { params: { [constants.BROTLI_PARAM_QUALITY]: 5 } }) : raw,
    head: {
      'content-type': TYPES[ext] ?? 'application/octet-stream', etag: `"${createHash('sha256').update(raw).digest('hex').slice(0, 16)}"`,
      'cache-control': path.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'public, max-age=0, must-revalidate',
      ...(br ? { 'content-encoding': 'br' } : {}),
    },
  };
  files.set(root + path, made);
  return made;
}
async function serve(root: string) {
  const base = /src="([^"]*\/)assets\//.exec(readFileSync(join(root, 'index.html'), 'utf8'))![1];
  const server = createServer((req, res) => {
    const p = decodeURIComponent((req.url ?? '/').split('?')[0]).replace(base, '/');
    const f = file(root, p === '/' ? '/index.html' : p);
    const answer = () => {
      if (!f) { res.writeHead(404).end(); return; }
      if (req.headers['if-none-match'] === f.head.etag) { res.writeHead(304, f.head).end(); return; }
      res.writeHead(200, { ...f.head, 'content-length': String(f.body.length) });
      if (net) sending.push({ res, body: f.body, at: 0 }); else res.end(f.body);
    };
    if (net) setTimeout(answer, net.rtt); else answer();
  });
  await new Promise<void>((r) => server.listen(0, r));
  const url = `http://localhost:${(server.address() as { port: number }).port}${base}`;
  return { root, server, url };
}

const browser = await chromium.launch();
const { defaultBrowserType: _, ...phone } = devices['iPhone 13'];
const median = (xs: number[]) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)];
/** Milliseconds from the tap to the first word on the screen. */
async function firstWord(ctx: any, url: string): Promise<number> {
  const page = await ctx.newPage();
  await (await ctx.newCDPSession(page)).send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await page.addInitScript(() => {
    const w = window as any;
    new MutationObserver(() => {
      const root = document.getElementById('root');
      if (!w.firstWord && root && !document.getElementById('boot') && root.textContent!.length > 40) w.firstWord = performance.now();
    }).observe(document, { childList: true, subtree: true });
  });
  await page.goto(url, { waitUntil: 'commit' });
  await page.waitForFunction(() => (window as any).firstWord, null, { timeout: 60_000 });
  const ms = await page.evaluate(() => Math.round((window as any).firstWord));
  await page.close();
  return ms;
}
const builds = [];
for (const root of ROOTS) builds.push({ ...await serve(root), ctx: await browser.newContext(phone) });
/** `rounds` launches of every build, in turn and in alternating order. */
async function compare(what: string, rounds: number, launch: (b: typeof builds[number]) => Promise<number>) {
  const ms = new Map(builds.map((b) => [b, [] as number[]]));
  for (let i = 0; i < rounds; i++) for (const b of i % 2 ? [...builds].reverse() : builds) ms.get(b)!.push(await launch(b));
  for (const [b, xs] of ms) console.log(`${what.padEnd(24)} ${b.root.padEnd(16)} ${String(median(xs)).padStart(5)} ms   (${Math.min(...xs)} to ${Math.max(...xs)})`);
}

for (const b of builds) {
  const visit = await b.ctx.newPage();
  await visit.goto(b.url);
  await visit.waitForFunction(() => navigator.serviceWorker.controller, null, { timeout: 20_000 });
  await visit.waitForTimeout(8000); // the worker's install, and what the visit hands it
  await visit.close();
}
for (const [name, shape] of Object.entries(NETS)) {
  net = shape;
  await compare(`first visit, ${name}`, 5, async (b) => {
    const ctx = await browser.newContext(phone);
    try { return await firstWord(ctx, b.url); } finally { await ctx.close(); }
  });
}
net = null;
await compare('launch, all cached', 9, (b) => firstWord(b.ctx, b.url));

for (const { root, server, url, ctx } of builds) {
  await ctx.setOffline(true);
  server.closeAllConnections(); server.close();
  const page = await ctx.newPage();
  const shut: string[] = [], tabs = ['feed', 'words', 'session', 'kurs', 'exam', 'progress', 'settings'];
  for (const tab of tabs) {
    await page.goto(`${url}#/${tab}`);
    await page.reload();
    await page.waitForTimeout(700);
    if (await page.locator('[role=alert]').count()) shut.push(tab);
  }
  console.log(`offline after one visit  ${root.padEnd(16)} ${tabs.length - shut.length} of ${tabs.length} pages open${shut.length ? `, not ${shut.join(', ')}` : ''}`);
}
await browser.close();
process.exit(0);
