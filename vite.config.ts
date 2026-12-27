import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { rmSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { execSync } from 'node:child_process';
import { publicCopy } from './scripts/marketing/publicCopyPlugin.ts';
import { siteBase } from './scripts/pages/base.ts';
import { packCards, LATE } from './src/data/pack.ts';

/** Which commit this bundle was built from, and when.
 *
 *  There was no way to tell whether the app on a phone was the build you just
 *  deployed — the service worker serves an offline-first shell, so "did my fix
 *  land?" was answered by reloading and hoping. Written into `index.html` at build
 *  time (`buildStamp`, below) and read back by `lib/build.ts`.
 *
 *  Vercel exposes the commit in the environment; a local build asks git; neither
 *  is fatal, because a stamp that fails the build is worse than a stamp that says
 *  "dev".
 *
 *  **Both of those failed on the deploy that actually matters.** A `vercel --prod`
 *  from the CLI is not a git-linked deploy, so `VERCEL_GIT_COMMIT_SHA` is unset —
 *  and `.vercelignore` excludes `.git`, so the `git rev-parse` fallback has no
 *  repository to ask on the builder either. Every production build has therefore
 *  been stamped `"dev"`, which is precisely the question this file exists to
 *  answer. It cost a whole review pass run against the wrong tree (LESSONS, *The
 *  tree you were handed is not the product*), where `builtAt` had to be triangulated
 *  against commit timestamps because the sha said nothing.
 *
 *  `LEXI_BUILD_SHA` is the third rung: read the sha on the *deploying* machine and
 *  hand it to the builder. See `npm run deploy`. */
const buildSha = (() => {
  const explicit = process.env.LEXI_BUILD_SHA;
  if (explicit) return explicit.slice(0, 7);
  const fromCi = process.env.VERCEL_GIT_COMMIT_SHA;
  if (fromCi) return fromCi.slice(0, 7);
  try { return execSync('git rev-parse --short HEAD', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); }
  catch { return 'dev'; }
})();
const buildTime = new Date().toISOString();

/** The same stamp as a file the *running* app can fetch, so it can compare what it
 *  is against what the server is serving. Emitted rather than committed: a file in
 *  `public/` would be a value someone has to remember to update. */
const versionStamp = {
  name: 'lexi-version-stamp',
  generateBundle(this: { emitFile: (f: { type: 'asset'; fileName: string; source: string }) => void }) {
    this.emitFile({
      type: 'asset',
      fileName: 'version.json',
      source: JSON.stringify({ sha: buildSha, builtAt: buildTime }) + '\n',
    });
  },
};

/** The stamp goes in the shell, not the bundle (2026-11-30). It was a `define`, compiled
 *  into the entry, so every build renamed the entry and the 14 chunks that import it,
 *  and a deploy that changed no code cost every learner the 275 KB entry and the worker
 *  a refresh of everything else they held. `index.html` is fetched on every deploy
 *  anyway, and the stamp names *that* page's build, which is what it is asked. Two
 *  `<meta>` tags, so the CSP's pinned inline script is untouched; `scripts/budget.ts`
 *  fails if the stamp reaches a chunk again. */
const buildStamp: Plugin = {
  name: 'lexi-build-stamp',
  transformIndexHtml: () => [
    { tag: 'meta', attrs: { name: 'lexi-build', content: buildSha }, injectTo: 'head' },
    { tag: 'meta', attrs: { name: 'lexi-built-at', content: buildTime }, injectTo: 'head' },
  ],
};

/** `public/` is copied verbatim, so the canonical corpus would ride along as 5.4 MB
 *  of dead weight that nothing fetches — `initData` boots on `cards.json` and the
 *  rest arrives from `detail.json` (see scripts/corpus/split.ts). It stays in the
 *  repo because every `scripts/corpus/*` tool and eight test files read it; it just
 *  has no business in a deploy.
 *
 *  Done here rather than in `.vercelignore`, which is applied to CLI uploads and not
 *  to Vercel's git-integration clones — the path this project actually deploys by. */
const dropCanonicalCorpus = {
  name: 'lexi-drop-canonical-corpus',
  closeBundle() {
    rmSync(join('dist', 'data', 'vocab.json'), { force: true });
  },
};

/** `data/cards.pack.json`: the boot file, packed from `public/data/cards.json` (see
 *  src/data/pack.ts). It is emitted, not committed, for the same reason as the version
 *  stamp: a second copy in `public/` would be a file someone has to remember to
 *  regenerate, and every corpus script writes `cards.json`. The dev server packs on
 *  each request, so dev boots through the same path as production. `cards.json` itself
 *  still ships, because a shell older than the pack asks for it. */
const cardsPack = (() => {
  const source = join('public', 'data', 'cards.json');
  let base = '/';
  const packed = () => JSON.stringify(packCards(JSON.parse(readFileSync(source, 'utf8')), LATE));
  return {
    name: 'lexi-cards-pack',
    configResolved(config: { base: string }) { base = config.base; },
    /** The three files the boot asks for (`initData`), named in the page so they are
     *  fetched beside the bundle and not after it has arrived and run (2026-12-26).
     *  `crossorigin` is what lets a plain `fetch()` use a preload. */
    transformIndexHtml: () => ['cards.pack', 'sectors', 'freq'].map((f) => ({
      tag: 'link', attrs: { rel: 'preload', as: 'fetch', crossorigin: true, href: `${base}data/${f}.json` }, injectTo: 'head' as const,
    })),
    configureServer(server: { middlewares: { use: (fn: (req: { url?: string }, res: { setHeader: (k: string, v: string) => void; end: (s: string) => void }, next: () => void) => void) => void } }) {
      server.middlewares.use((req, res, next) => {
        if (!req.url?.split('?')[0].endsWith('/data/cards.pack.json')) return next();
        res.setHeader('Content-Type', 'application/json');
        res.end(packed());
      });
    },
    generateBundle(this: { emitFile: (f: { type: 'asset'; fileName: string; source: string }) => void }) {
      this.emitFile({ type: 'asset', fileName: 'data/cards.pack.json', source: packed() });
    },
  };
})();

/** A build for an app store: `VITE_STORE_BUILD=1 npm run build`.
 *
 *  Two things differ, and `docs/STORES.md` says why each one does.
 *  - **Relative asset URLs.** A native shell (Capacitor) serves the bundle from its
 *    own scheme and root, not from Vercel's `/` or GitHub Pages' `/lexi/`, so every
 *    URL in the build has to resolve against the page it sits in.
 *  - **`import.meta.env.VITE_STORE_BUILD`** reaches the app (Vite exposes any
 *    `VITE_` variable), where `lib/platform.ts` turns off what a store listing may
 *    not carry: a support link that reads as a donation ask (Guideline 3.1.1).
 *    Until 2026-12-12 it also turned off the news stories, which had no
 *    publisher's permission (5.2.2). The world brief that replaced them is
 *    Wikipedia's text under CC BY-SA, so it is the same in every copy. */
const storeBuild = process.env.VITE_STORE_BUILD === '1';

export default defineConfig({
  // GitHub Pages serves from https://<user>.github.io/lexi/ (subpath), but Vercel
  // serves from the domain root. Vercel sets VERCEL=1 at build time, so serve from
  // '/' there and '/lexi/' everywhere else, or `LEXI_BASE` where a self-hosted copy
  // names its own path. Everything (index.html asset URLs, the
  // service worker registration via BASE_URL) derives from this. A store build
  // takes precedence: see `storeBuild` above.
  base: storeBuild ? './' : siteBase(process.env),
  // `publicCopy` stamps the word counts and the public origin into index.html's
  // meta tags from the shipped data (see src/lib/publicCopy.ts).
  plugins: [react(), tailwindcss(), dropCanonicalCorpus, versionStamp, buildStamp, cardsPack, publicCopy()],
});
