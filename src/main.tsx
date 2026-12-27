import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { initData } from './data/index.ts';
import { hydrate, applyTextScale } from './store.ts';
import { applyTheme, watchSystemTheme } from './theme.ts';
import { shouldReloadForChunk } from './lib/chunkReload.ts';
import { dropRefParam } from './lib/ref.ts';
import { parseGateHash } from './lib/tuer.ts';
import { topLayer } from './components/Layer.tsx';
import { parseHash } from './route.ts';
import { loadLively } from './lib/lively.ts';
import { loadGans } from './components/Gans.tsx';

// The splash watchdog in `index.html` stands down the moment this module runs.
// From here on the boot has its own budgets (below) and its own error screen; the
// watchdog exists for the case where none of this code ever loaded.
(window as Window & { __lexiBooted?: boolean }).__lexiBooted = true;

// A `?ref=` campaign tag is for the host's request log and nothing else — see
// lib/ref.ts. First, before any code reads `location`.
dropRefParam();
applyTheme();
watchSystemTheme();
applyTextScale(); // rem ramp: apply the learner’s text-size choice before paint

const root = createRoot(document.getElementById('root')!);

/** How long the boot waits for stored progress before painting without it.
 *  Well past a real hydrate (tens of milliseconds, even for a large card map)
 *  and well short of the point where somebody force-quits. */
const HYDRATE_BUDGET_MS = 4000;

/** How long the boot waits for the corpus before giving up and saying so.
 *  Generous — this is three fetches over whatever connection a phone has on a
 *  train — but finite, because the alternative is a splash with no end. */
const LEXICON_BUDGET_MS = 15000;

// Ask the browser to mark our storage durable. Progress is local-first, so
// eviction (notably Safari’s 7-day ITP cleanup for non-installed sites) is
// total data loss. Chrome grants silently on engagement; installed PWAs get
// durability anyway; a refusal is harmless — the install nudge + backups are
// the fallback.
navigator.storage?.persist?.().catch(() => {});

// Persona seeding, development only. `import.meta.env.DEV` is replaced with a
// literal at build time, so the whole branch and the module it imports are
// dropped from a production bundle — verified with
// `npm run build && grep -c devseed dist/assets/*.js`.
//
// Runs *before* `hydrate()`, because it writes the store that hydrate is about
// to read — and then simply falls through to it. No reload: see the note in
// devseed on why one loops on Safari.
async function boot() {
  if (import.meta.env.DEV && new URLSearchParams(location.search).has('seed')) {
    const [{ applySeedFromUrl }, store] = await Promise.all([
      import('./lib/devseed.ts'),
      import('./store.ts'),
    ]);
    await initData();                       // the seeder picks words out of the lexicon
    // Budgeted like the hydrate below and for the same reason: a wedged store
    // must not be able to hold the splash open, not even in a dev branch.
    await Promise.race([
      applySeedFromUrl(store.importData),
      new Promise((r) => setTimeout(r, HYDRATE_BUDGET_MS)),
    ]);
  }
  // The lexicon is not optional — without it there is no app. But "not optional"
  // is a reason to **fail**, not a reason to hang: an unbudgeted `await` on three
  // `fetch`es is a splash that can stay up forever, and a learner staring at a
  // logo has no idea whether to wait or reload. Budgeted so the failure becomes
  // the error screen below, which at least says what to do.
  await Promise.race([
    initData(),
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error('lexicon-timeout')), LEXICON_BUDGET_MS)),
  ]);

  // **Progress is optional to *start*.** `hydrate()` reads IndexedDB, and the
  // one thing this app must never do is sit on its boot splash forever: the
  // learner's history is on disk either way, and an app that will not open is
  // worse than one that opens without it.
  //
  // `lib/idb.ts` already bounds a *hung open request*. This bounds the rest —
  // a blocked transaction, a wedged origin, a storage layer that accepts the
  // open and then never answers. Caught on an iOS Simulator whose site data had
  // been left half-written: the splash animated forever, with no error to show
  // and no fallback reached, because nothing had rejected.
  //
  // A late hydrate is harmless: the store emits and React re-renders.
  await Promise.race([
    hydrate(),
    new Promise((r) => setTimeout(r, HYDRATE_BUDGET_MS)),
  ]);
  // Der Türsteher (lib/tuer.ts): a door opened by a Shortcuts automation renders
  // instead of the app, from its own chunk, so the boot set does not grow.
  if (parseGateHash(location.hash)) {
    const { default: Tuer } = await import('./views/Tuer.tsx');
    root.render(<StrictMode><Tuer /></StrictMode>);
    return;
  }
  root.render(<StrictMode><App /></StrictMode>);
}

// Load the lexicon and hydrate the learner’s progress (IndexedDB) before first
// paint, so the app renders with real data in one shot.
const booted = boot()
  .catch((err) => {
    console.error('Failed to load lexicon', err);
    // Tokens, not hex. The old literals (#e6edf3 on #8b97a7) were written for the
    // dark console theme and read at roughly 2.5:1 on the warm paper ground the
    // app has used since 2026-08-26 — the one screen that has to be legible.
    //
    // The second button is for a cache that is itself the problem: it clears the
    // worker and Cache Storage (`resetCaches`) and never touches progress.
    const btn = { marginTop: 12, padding: '10px 18px', borderRadius: 999, fontWeight: 700, cursor: 'pointer', font: 'inherit' } as const;
    root.render(
      <div role="alert" style={{ display: 'grid', placeItems: 'center', alignContent: 'center', gap: 4, height: '100dvh', padding: 24, textAlign: 'center', color: 'var(--color-txt)', fontFamily: 'var(--font-sans)' }}>
        <p style={{ margin: 0, fontWeight: 600 }}>Couldn’t load the lexicon.</p>
        <p style={{ margin: 0, color: 'var(--color-dim)' }}>Check your connection and reload. Your progress is still on this device.</p>
        <button onClick={() => location.reload()}
          style={{ ...btn, border: 0, background: 'var(--color-accent)', color: 'var(--color-bg)' }}>
          Reload
        </button>
        <button onClick={() => {
          void import('./lib/build.ts').then((m) => m.resetCaches())
            .then((ok) => { if (!ok) alert('Lexi can’t be reached, so nothing was cleared. Connect and try again.'); });
        }}
          style={{ ...btn, border: '1px solid var(--color-line)', background: 'transparent', color: 'var(--color-txt)' }}>
          Reload without the cache
        </button>
      </div>,
    );
  });

// A lazy chunk of this build that the server no longer has — see lib/chunkReload.ts.
// Only the reload decision lives there; `preventDefault` tells Vite not to rethrow,
// because the page is about to be replaced. When the answer is no, the error
// reaches the view's ErrorBoundary as before.
window.addEventListener('vite:preloadError', (event) => {
  const reload = shouldReloadForChunk({
    now: Date.now(),
    online: navigator.onLine !== false,
    storage: (() => { try { return sessionStorage; } catch { return null; } })(),
  });
  if (!reload) return;
  event.preventDefault();
  location.reload();
});

/** Run something once the first word is up, or the boot has said it can't be.
 *
 *  **`load` is not that moment** *(2026-12-26)*. A fetch made by a script does not hold
 *  `load` back, so it fired as soon as the bundle had run, with the cards still on their
 *  way, and everything waiting on it shared the connection with them. The inflection
 *  table alone is over half the size of the cards. */
const afterFirstWord = (fn: () => void) => { void booted.then(() => setTimeout(fn, 0)); };

// Register the service worker for offline use (production only).
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  // What the first visit fetched before this worker existed (lib/keepVisit.ts). Asked
  // twice, for what was still on its way the first time.
  if (!navigator.serviceWorker.controller) {
    const keep = () => { void import('./lib/keepVisit.ts').then((m) => m.keepVisit()); };
    navigator.serviceWorker.addEventListener('controllerchange', () => { keep(); setTimeout(keep, 5000); }, { once: true });
  }
  afterFirstWord(() => {
    navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => {});
  });
}

// Take the newest build, once, while booting. The decision lives in
// `lib/build.ts` — it has three guards against a reload loop and they are worth
// a test, which a module side effect is not. Fired on `load` and behind a
// dynamic import so it cannot delay the first word on the screen; that is the
// whole point of the cache-first worker it exists to complete.
if (typeof window !== 'undefined' && import.meta.env.PROD) {
  const check = async () => {
    const { reloadIfBuildMoved } = await import('./lib/build.ts');
    await reloadIfBuildMoved({
      now: () => performance.now(),
      storage: (() => { try { return sessionStorage; } catch { return null; } })(),
      reload: () => location.reload(),
    });
  };
  if (document.readyState === 'complete') void check();
  else window.addEventListener('load', () => { void check(); }, { once: true });

  // The same question on coming back after a while: a Home Screen app is resumed for
  // days and boots rarely (`reloadOnReturn`). Only the two pages that hold nothing half
  // done, with nothing open over them, and only until the first touch.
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
    void import('./lib/build.ts').then((m) => m.reloadOnReturn({
      awayMs,
      resting: () => !touched && !document.hidden && !topLayer() && ['feed', 'progress'].includes(parseHash().view),
      storage: (() => { try { return sessionStorage; } catch { return null; } })(),
      reload: () => location.reload(),
      fetchShell: () => navigator.serviceWorker?.controller?.postMessage({ type: 'fetch-shell' }),
    })).catch(() => { /* offline, or a chunk of a build that is gone: as it was */ });
  });
}

// The attested inflection table, after first paint and never before it.
//
// Nothing on the feed uses the matcher, so the common session does not have to wait
// for this; the matcher rebuilds itself when it lands.
afterFirstWord(() => { void import('./lib/inflections.ts').then((m) => m.loadInflections()); });

// The reactions and the goose, after the first word: every page is right without them
// (DESIGN §7). Both now rather than when first needed, so a session finished offline, or
// after a deploy has renamed the files, still gets its finish.
afterFirstWord(() => { void loadLively(); void loadGans(); });
