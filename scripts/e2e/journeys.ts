// The journeys a learner cannot do without, driven in a real browser over `dist/`.
//
//   npm run build && npm run e2e
//
// Vitest covers the logic in Node, with storage shimmed. Nothing there can see the app
// fail to start, the CSP block a file, a grade not survive a reload, or the service
// worker serve a shell it cannot launch. Each journey below is one of those, and each
// starts from empty storage, because that is the learner nobody is there to help.
//
// Chromium only, and no judgement about looks: layout and gesture are still checked on
// the iPhone Simulator (the `lexi-persona-drive` skill).
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import assert from 'node:assert/strict';
import { chromium, type Browser, type BrowserContext, type Page } from 'playwright';

const DIST = 'dist';
if (!existsSync(join(DIST, 'index.html'))) {
  console.error('dist/ is not there. Run `npm run build` first.');
  process.exit(1);
}

// ---- the server: dist/ under /lexi/, with the headers production sends -------------
const vercel = JSON.parse(readFileSync('vercel.json', 'utf8')) as
  { headers: { source: string; headers: { key: string; value: string }[] }[] };
const everywhere = Object.fromEntries(
  vercel.headers.find((h) => h.source === '/(.*)')!.headers.map((h) => [h.key, h.value]));
const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2',
  '.webmanifest': 'application/manifest+json', '.mp3': 'audio/mpeg',
};
const server = createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url ?? '/', 'http://x').pathname).replace(/^\/lexi/, '');
  let file = join(DIST, normalize(path).replace(/^(\.\.[/\\])+/, ''));
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
  // A missing file is a 404, as on Vercel. Answering with the shell would hide it.
  if (!existsSync(file)) { res.writeHead(404, everywhere).end(); return; }
  res.writeHead(200, { ...everywhere, 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream' });
  res.end(readFileSync(file));
});
await new Promise<void>((ok) => server.listen(0, '127.0.0.1', ok));
const origin = `http://127.0.0.1:${(server.address() as { port: number }).port}`;
const app = `${origin}/lexi/`;

// ---- a learner ---------------------------------------------------------------------
interface Learner { page: Page; context: BrowserContext; faults: string[] }

async function learner(browser: Browser): Promise<Learner> {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const faults: string[] = [];
  const page = await context.newPage();
  page.on('pageerror', (e) => faults.push(`uncaught: ${e.message}`));
  // A CSP refusal and a missing file both arrive as console errors.
  page.on('console', (m) => { if (m.type() === 'error') faults.push(`console: ${m.text()}`); });
  // Local-first is a promise about the network: nothing leaves until the learner asks.
  page.on('request', (r) => { if (/^https?:/.test(r.url()) && !r.url().startsWith(origin)) faults.push(`left the device: ${r.url()}`); });
  // The first-visit tips cover the screen until they are read or skipped.
  const skip = page.getByRole('button', { name: 'Skip', exact: true });
  await page.addLocatorHandler(skip, () => skip.click());
  return { page, context, faults };
}

/** The saved schedule, read from IndexedDB rather than from the screen. */
const schedule = (page: Page) => page.evaluate(() => new Promise<Record<string, { reps: number }>>((ok, no) => {
  const open = indexedDB.open('lexi');
  open.onerror = () => no(open.error);
  open.onsuccess = () => {
    const get = open.result.transaction('kv').objectStore('kv').get('lexi.cards.v1');
    get.onerror = () => no(get.error);
    get.onsuccess = () => { open.result.close(); ok(get.result ?? {}); };
  };
}));

const ready = (page: Page) => page.getByRole('button', { name: 'Look up a word' }).waitFor();

async function open(page: Page, hash: string) {
  await page.goto(app + hash);
  await ready(page);
}

/** Say *Got it* to the card on view, and return once the session has moved on.
 *
 *  A card ignores a press in its first 280 ms (`GRADE_SETTLE_MS`, Review.tsx), and a script is
 *  quicker than that. A press that was ignored looked like a grade that was lost (2026-12-27). */
async function gotIt(page: Page) {
  const at = await page.getByLabel(/^Card \d+ of \d+ in this session$/).getAttribute('aria-label');
  await page.waitForTimeout(300);
  await page.getByRole('button', { name: /^Got it, back in/ }).click();
  await page.waitForFunction((was) => document.querySelector('.session-count')?.getAttribute('aria-label') !== was, at);
}

/** Answer `n` first sights in *Heute*, and wait until they are stored. */
async function study(page: Page, n: number) {
  await open(page, '#/session');
  const before = Object.keys(await schedule(page)).length;
  for (let i = 0; i < n; i++) await gotIt(page);
  for (let i = 0; i < 50; i++) {
    if (Object.keys(await schedule(page)).length === before + n) return;
    await page.waitForTimeout(100);
  }
  assert.fail(`${n} words were graded and ${Object.keys(await schedule(page)).length - before} were stored`);
}

// ---- the journeys --------------------------------------------------------------------
const journeys: Record<string, (l: Learner) => Promise<void>> = {
  async 'a first visit shows a word, and every room opens'({ page }) {
    await page.goto(app);
    await page.locator('[id^="hw-"]').first().waitFor();
    for (const room of ['words', 'decks', 'kurs', 'kurs/a1', 'plan', 'bibliothek', 'session', 'exam', 'progress', 'profile', 'settings']) {
      await open(page, `#/${room}`);
      await page.waitForFunction(() => (document.querySelector('main')?.textContent ?? '').length > 60)
        .catch(() => assert.fail(`#/${room} is empty`));
      assert.equal(await page.getByRole('alert').count(), 0, `#/${room} shows an error`);
    }
  },

  async 'graded words are still there after a reload'({ page }) {
    await study(page, 3);
    const was = await schedule(page);
    await page.reload();
    await ready(page);
    assert.deepEqual(await schedule(page), was);
  },

  async 'a grade given just before leaving is saved'({ page }) {
    await open(page, '#/session');
    await gotIt(page);
    await page.goto(`${app}legal.html`); // inside the store's 400 ms write delay
    await open(page, '#/progress');
    await page.waitForFunction(() => localStorage.getItem('lexi.cards.v1') === null);
    assert.equal(Object.keys(await schedule(page)).length, 1);
  },

  async 'a word saved in the feed is still saved after a reload'({ page }) {
    await open(page, '#/feed');
    const save = page.getByRole('button', { name: /^Learn .+ in my next session$/ }).first();
    await save.click();
    const saved = () => page.evaluate(() => (JSON.parse(localStorage.getItem('lexi.saved.v1') ?? '[]') as unknown[]).length);
    assert.equal(await saved(), 1);
    await page.reload();
    await page.getByRole('button', { name: /^1 of 5 words saved today/ }).waitFor();
  },

  async 'a backup brings the work back on another device'({ page, context }) {
    await study(page, 2);
    const was = await schedule(page);
    await open(page, '#/settings');
    const [file] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Export backup' }).click()]);
    const path = await file.path();
    const other = await learner(context.browser()!);
    try {
      other.page.on('dialog', (d) => void d.accept());
      await open(other.page, '#/settings');
      const reloaded = other.page.waitForEvent('load');
      await other.page.getByLabel('Choose a Lexi backup file to import').setInputFiles(path);
      await reloaded;
      await ready(other.page);
      assert.deepEqual(JSON.parse(JSON.stringify(await schedule(other.page))), JSON.parse(JSON.stringify(was)));
      assert.deepEqual(other.faults, []);
    } finally { await other.context.close(); }
  },

  async 'the app opens and studies with no connection'({ page, context, faults }) {
    await page.goto(app);
    // Not `waitForFunction`: it takes an async predicate's promise for a yes.
    await page.evaluate(async () => {
      const { active } = await navigator.serviceWorker.ready;
      while (active!.state !== 'activated' || !navigator.serviceWorker.controller) await new Promise((r) => setTimeout(r, 50));
    });
    await context.setOffline(true);
    await page.goto('about:blank');
    await study(page, 1);
    // Background checks and prefetches that find no network are expected here.
    faults.splice(0, faults.length, ...faults.filter((f) => !/Failed to (load resource|fetch dynamically imported)/.test(f)));
  },

  async 'the pages outside the app open'({ page }) {
    for (const file of ['legal.html', 'about.html']) {
      const res = await page.goto(app + file);
      assert.equal(res?.status(), 200, file);
      assert.ok((await page.locator('body').innerText()).length > 500, `${file} is empty`);
    }
  },
};

const browser = await chromium.launch();
let failed = 0;
// Side by side: each has its own storage, and they mostly wait.
await Promise.all(Object.entries(journeys).map(async ([name, run]) => {
  const l = await learner(browser);
  l.page.setDefaultTimeout(20_000);
  const from = Date.now();
  try {
    await run(l);
    assert.deepEqual(l.faults, [], 'the browser reported faults');
    console.log(`ok    ${name}  ${Date.now() - from} ms`);
  } catch (err) {
    failed++;
    console.error(`FAIL  ${name}\n      ${(err as Error).message.split('\n').slice(0, 6).join('\n      ')}\n      ${l.faults.join('\n      ')}`);
  } finally { await l.context.close(); }
}));
await browser.close();
server.close();
console.log(failed ? `e2e: ${failed} FAILED` : 'e2e: PASS');
process.exit(failed ? 1 : 0);
