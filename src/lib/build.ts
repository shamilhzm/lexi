// Which build is actually running, and whether it is the one that is deployed.
//
// A local-first app with an offline-first service worker has a real problem here:
// the shell is served from cache, so "is the phone running the fix I just shipped?"
// could only be answered by reloading and guessing. That is a bad position to test
// from — a fix that did land and a fix that did not look identical.
//
// Two halves, and both are needed:
//
//   * **What am I running?** `BUILD` is read from the page: `vite.config.ts`
//     writes the commit and the build time into `index.html` as two `<meta>`
//     tags. Not into the bundle, since 2026-11-30: a value compiled into the
//     entry renamed it, and every chunk that imports it, on every deploy.
//   * **What is deployed?** `version.json` is emitted beside the bundle with the
//     same stamp, and fetched with `cache: 'no-store'` so neither the HTTP cache
//     nor the service worker can answer for it.
//
// Comparing the two is the only honest way to say "you are up to date", and it is
// why the stamp is emitted as a file rather than committed as a constant.

/** The app as it ran before the 2026-09-05 redesign — flip-card front door, five
 *  tabs, the grammar room — deployed and kept, so "let me see how it used to
 *  work" costs a link rather than a feature flag, two UIs in one bundle, or a
 *  rollback nobody can undo.
 *
 *  **It is its own Vercel project, and that is not incidental.** The first
 *  attempt pointed at the previous *deployment* URL of the main project, on the
 *  reasoning that Vercel deployment URLs are immutable. They are — and they are
 *  also **protected**: once a deployment stops being production, Vercel
 *  Authentication gates it, so the link served a Vercel login page. It answered
 *  `200`, which is how it survived a status-code check and would have shipped.
 *  A separate project's *production* alias is public by the same rule that makes
 *  the main one public, and it needed no change to anyone's security settings.
 *
 *  **The caveat is the origin.** Browser storage belongs to one address, so the
 *  old build opens with no progress in it: it is a place to compare the
 *  *experience*, not a way back to your history. Settings says so beside the
 *  link and points at Backup/Restore for anyone who wants the comparison with
 *  real data. */
export const PREVIOUS_BUILD = {
  url: 'https://lexi-classic.vercel.app',
  /** What that build was, in one line, so the link is not a mystery door. */
  label: 'before the 2026-09-05 redesign, with the flip-card home, five tabs and grammar drills',
};

/** A `<meta>` tag's content in the page this code runs in, or null: under Node
 *  (the tests) there is no page. */
export function stampFrom(doc: Pick<Document, 'querySelector'> | undefined, name: string): string | null {
  return doc?.querySelector<HTMLMetaElement>(`meta[name="${name}"]`)?.content || null;
}

/** The build of the shell this page was loaded from. The bundle can be shared by
 *  several builds now, so it is the shell, not the code, that knows which one. */
export const BUILD = {
  sha: stampFrom(globalThis.document, 'lexi-build') ?? 'dev',
  builtAt: stampFrom(globalThis.document, 'lexi-built-at') ?? new Date().toISOString(),
};

/** Human form: "16 Aug 2026, 18:31". Locale-independent order (day first) because
 *  the app's voice is German-facing and 08/16 vs 16/08 is exactly the ambiguity a
 *  version stamp cannot afford. */
export function buildLabel(iso: string = BUILD.builtAt): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'unknown';
  return d.toLocaleString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit',
  });
}

export type UpdateState =
  | { kind: 'current' }
  | { kind: 'stale'; sha: string; builtAt: string }
  /** Could not reach the server — offline, or the deploy has no stamp yet. */
  | { kind: 'unknown'; why: string };

/** Ask the server what it is serving. Never throws: this is a diagnostic, and a
 *  diagnostic that can break the settings screen is worse than no diagnostic. */
export async function checkForUpdate(): Promise<UpdateState> {
  if (typeof fetch === 'undefined') return { kind: 'unknown', why: 'not supported here' };
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return { kind: 'unknown', why: 'You’re offline. Reconnect to check.' };
  }
  try {
    // `no-store` twice over: the header for the HTTP cache, and a cache-busting
    // query so a service worker that ignores it still cannot answer from cache.
    const url = `${import.meta.env.BASE_URL}version.json?t=${Date.now()}`;
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) return { kind: 'unknown', why: `The server didn’t answer (${res.status}).` };
    const live = await res.json() as { sha?: string; builtAt?: string };
    if (!live?.sha) return { kind: 'unknown', why: 'The server didn’t report a version.' };
    if (live.sha === BUILD.sha) return { kind: 'current' };
    return { kind: 'stale', sha: live.sha, builtAt: live.builtAt ?? '' };
  } catch {
    return { kind: 'unknown', why: 'Couldn’t reach the server.' };
  }
}

/** What the next launch reads before its first word. */
const BOOT_FILE = /\/data\/(?:cards\.pack|cards|sectors|freq)\.json$/;

/** Take the newest build: forget the shell and the boot files, and reload.
 *
 *  A plain reload is not enough, because the worker answers with the shell it holds.
 *  With the shell gone it has to fetch one, and adopting that shell replaces the files
 *  it renamed (`adoptShell` in sw.js).
 *
 *  **Only those** *(2026-12-26)*. This used to delete every cache and the worker with
 *  it, so pressing *Update now* threw away the dictionary and the recordings a learner
 *  had downloaded for offline use, about 24 MB, while Settings went on saying they were
 *  on the device. Progress was never in any of this: it lives in IndexedDB. */
export async function updateNow(): Promise<void> {
  try {
    if (typeof caches !== 'undefined') {
      for (const name of await caches.keys()) {
        const cache = await caches.open(name);
        for (const req of await cache.keys()) {
          const { pathname } = new URL(req.url);
          if (/(?:\/|\/index\.html)$/.test(pathname) || BOOT_FILE.test(pathname)) await cache.delete(req);
        }
      }
    }
    await (await navigator.serviceWorker?.getRegistration())?.update();
  } catch { /* a failed clear must still fall through to the reload */ }
  location.reload();
}

/** Drop every cache and the worker, then reload: the way out when the cache is itself
 *  what is broken. Resolves to false, having touched nothing, when the server does not
 *  answer. Without a connection those files are the only copy of the app there is, and
 *  clearing them turned a launch that failed once into one that could not succeed
 *  *(2026-12-26)*. */
export async function resetCaches(): Promise<boolean> {
  try {
    const res = await fetch(`${import.meta.env.BASE_URL}version.json?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) return false;
  } catch { return false; }
  try {
    for (const k of await caches.keys()) await caches.delete(k);
    for (const r of await navigator.serviceWorker.getRegistrations()) await r.unregister();
    localStorage.removeItem('lexi.offline.v1'); // what Settings says is on this device
  } catch { /* a failed clear must still fall through to the reload */ }
  location.reload();
  return true;
}

/** The reload key, exported so a test can name the thing it is asserting about. */
export const AUTORELOAD_KEY = 'lexi.autoreload.v1';

/** **The other half of a cache-first shell.**
 *
 *  `sw.js` serves the shell from Cache Storage and checks for a newer one on the
 *  way out, so nothing waits on the network — and so the launch after a deploy
 *  paints the previous build. This closes that: ask what the server is serving,
 *  and if the sha moved, reload once.
 *
 *  The *stamp*, not an ETag. `version.json` carries the commit the build was cut
 *  from, which is stable in a way an ETag is not — content negotiation can hand
 *  two encodings of identical bytes two different ETags, and a reload driven off
 *  that would loop forever on a phone.
 *
 *  Three guards, and the loop is the reason for all three:
 *
 *    - **Once per tab.** The flag is set *before* the reload, so if the worker's
 *      background revalidate has not landed yet, the second load finds the same
 *      mismatch and stops. Worst case the learner is one launch behind — exactly
 *      where they were before this existed — and the next launch has it.
 *    - **Only while booting.** Past `WINDOW_MS` somebody is *using* the app, and
 *      yanking the page out from under a session to save them one launch is not
 *      a trade anybody asked for. It waits.
 *    - **Never on a failure.** `unknown` — offline, no stamp, a 500 — is not
 *      evidence of anything and must not reload.
 *
 *  **And not before the shell is there** *(2026-11-30)*. The worker revalidates
 *  `index.html` in the background, and on production the first launch after
 *  `001f968` reloaded before it had landed: the reload served the old shell, the
 *  guard stopped there, and only the next launch was new. With the stamp in the
 *  shell, the wait has something to read: `shellReady` holds the reload until
 *  the cached shell carries the sha `version.json` reports, inside the boot
 *  window. If it does not land in time nothing reloads ('shell-pending'), and the
 *  next launch opens the new shell without a wasted reload.
 *
 *  Returns what it decided, so the test does not have to observe a side effect.
 *  Progress is untouched by any of this: it lives in IndexedDB. */
export type ReloadDecision = 'reloaded' | 'current' | 'already-tried' | 'in-session' | 'shell-pending' | 'unknown';

export async function reloadIfBuildMoved(opts: {
  now: () => number;
  storage: Pick<Storage, 'getItem' | 'setItem'> | null;
  reload: () => void;
  check?: () => Promise<UpdateState>;
  /** Whether a reload would open `sha`, given up to `withinMs` to become true. */
  ready?: (sha: string, withinMs: number) => Promise<boolean>;
  windowMs?: number;
} ): Promise<ReloadDecision> {
  const { now, storage, reload, check = checkForUpdate, windowMs = 5000 } = opts;
  const ready = opts.ready ?? ((sha: string, withinMs: number) => shellReady(sha, { timeoutMs: withinMs }));
  try {
    if (storage?.getItem(AUTORELOAD_KEY) === '1') return 'already-tried';
    const state = await check();
    if (state.kind === 'current') return 'current';
    if (state.kind !== 'stale') return 'unknown';
    const has = await ready(state.sha, Math.max(0, windowMs - now()));
    // Checked *after* the network call and the wait: the answer can arrive late,
    // and a reload is judged on when it would happen, not on when it was asked for.
    if (now() > windowMs) return 'in-session';
    if (!has) return 'shell-pending';
    storage?.setItem(AUTORELOAD_KEY, '1');
    reload();
    return 'reloaded';
  } catch {
    // Private mode throws on `sessionStorage`. A missing guard is a possible
    // loop, so a throw here means: do nothing.
    return 'unknown';
  }
}

/** The build a return last reloaded for, so one return cannot lead to two reloads. */
export const RETURN_KEY = 'lexi.returnreload.v1';

/** Away this long and coming back is a new visit, not a glance at a message. */
export const AWAY_MS = 10 * 60_000;

/** **The launch that never comes** *(2026-12-27)*.
 *
 *  `reloadIfBuildMoved` speaks only while booting, and leaves a page that missed that
 *  window to "the next launch". An iPhone has few of those: an app on the Home Screen is
 *  resumed, for days, with the page it already had, and so is a Safari tab. Found on the
 *  simulator, where a whole first visit ran on a build two days old.
 *
 *  So a return after `AWAY_MS` asks too. The worker looks for a new shell only when a page
 *  is opened, which a return is not, so `fetchShell` asks it to. The reload then has the
 *  guards of the boot one, and one more: `resting` must hold before *and* after the wait.
 *  It means a page that loses nothing by reloading, which nobody has touched since coming
 *  back. Otherwise it waits for the next return, with the new shell already on the device. */
export async function reloadOnReturn(opts: {
  awayMs: number;
  resting: () => boolean;
  storage: Pick<Storage, 'getItem' | 'setItem'> | null;
  reload: () => void;
  fetchShell: () => void;
  now?: () => number;
  check?: () => Promise<UpdateState>;
  ready?: (sha: string, withinMs: number) => Promise<boolean>;
  windowMs?: number;
}): Promise<ReloadDecision | 'glance'> {
  const { awayMs, resting, storage, reload, fetchShell, now = Date.now, check = checkForUpdate, windowMs = 5000 } = opts;
  const ready = opts.ready ?? ((sha: string, withinMs: number) => shellReady(sha, { timeoutMs: withinMs }));
  if (awayMs < AWAY_MS) return 'glance';
  const back = now();
  try {
    const state = await check();
    if (state.kind === 'current') return 'current';
    if (state.kind !== 'stale') return 'unknown';
    if (storage?.getItem(RETURN_KEY) === state.sha) return 'already-tried';
    fetchShell();
    if (!resting()) return 'in-session';
    const has = await ready(state.sha, Math.max(0, windowMs - (now() - back)));
    if (!resting() || now() - back > windowMs) return 'in-session';
    if (!has) return 'shell-pending';
    storage?.setItem(RETURN_KEY, state.sha);
    reload();
    return 'reloaded';
  } catch {
    return 'unknown'; // as above: no record of the reload, no reload
  }
}

/** Listen for returns, and ask on each. `idle` says whether the page showing holds
 *  nothing half done; a touch since coming back ends the chance until the next one. */
export function watchReturn(idle: () => boolean): void {
  let left = 0;
  let touched = false;
  const touch = () => { touched = true; };
  window.addEventListener('pointerdown', touch, true);
  window.addEventListener('keydown', touch, true);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { left = Date.now(); return; }
    if (!left) return;
    const awayMs = Date.now() - left;
    left = 0;
    touched = false;
    void reloadOnReturn({
      awayMs,
      // Loaded, too: a reload over a load that hung left Safari on an empty page.
      resting: () => !touched && !document.hidden && document.readyState === 'complete' && idle(),
      storage: (() => { try { return sessionStorage; } catch { return null; } })(),
      reload: () => location.reload(),
      fetchShell: () => navigator.serviceWorker?.controller?.postMessage({ type: 'fetch-shell' }),
    });
  });
}

/** The sha a shell's HTML was stamped with (`vite.config.ts`), or null. A regex,
 *  not a DOMParser: it has to run under Node in the tests too, and the tag is ours. */
export function shellSha(html: string): string | null {
  const tag = /<meta\b[^>]*\bname=["']lexi-build["'][^>]*>/i.exec(html)?.[0];
  return (tag && /\bcontent=["']([^"']*)["']/i.exec(tag)?.[1]) || null;
}

/** **Would a reload open `sha`?** *(2026-11-30)* A page the worker serves reloads
 *  onto whatever shell the worker holds, so this polls Cache Storage until the
 *  cached `index.html` carries `sha`, and says false if `timeoutMs` runs out first.
 *  A page no worker controls reloads from the network, which already has the new
 *  build: true at once. A cache read that throws counts as a shell not yet seen. */
export async function shellReady(sha: string, opts: {
  controlled?: boolean;
  match?: (url: string) => Promise<Response | undefined>;
  url?: string;
  timeoutMs?: number;
  intervalMs?: number;
  now?: () => number;
  sleep?: (ms: number) => Promise<void>;
} = {}): Promise<boolean> {
  const controlled = opts.controlled
    ?? (typeof navigator !== 'undefined' && !!navigator.serviceWorker?.controller);
  const match = opts.match
    ?? (typeof caches !== 'undefined' ? (u: string) => caches.match(u) : undefined);
  if (!controlled || !match) return true;
  const url = opts.url ?? new URL(`${import.meta.env.BASE_URL}index.html`, location.href).href;
  const { timeoutMs = 3000, intervalMs = 150, now = Date.now } = opts;
  const sleep = opts.sleep ?? ((ms: number) => new Promise<void>((r) => setTimeout(r, ms)));
  const deadline = now() + timeoutMs;
  for (;;) {
    try {
      const hit = await match(url);
      if (hit && shellSha(await hit.clone().text()) === sha) return true;
    } catch { /* not yet seen */ }
    if (now() + intervalMs > deadline) return false;
    await sleep(intervalMs);
  }
}
