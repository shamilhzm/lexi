// Size budget for a built `dist/` — run by CI after `npm run build`.
//
//   node scripts/budget.ts
//
// ## Why *(panel review, 2026-09-25)*
//
// Nothing stopped the boot growing. The backlog still said "706 KB (210 KB
// gzipped)" when the entry chunk measured 817,631 bytes raw and 248,836 gzipped
// (2026-09-25), and `cards.json` — fetched whole before the first word paints —
// grew with every corpus batch. Vite's "chunks larger than 500 kB" warning has
// printed on every build for months, which is the same as not printing.
//
// These are **ceilings, not targets**. This script measured, on 2026-09-26 (KB =
// 1024 bytes, gzip -9): entry 245.0, CSS 12.4, `cards.json` 420.3, boot set 740.0.
// The limits leave room for the panel branches that were in flight. Raising one is
// allowed — in its own commit, with the reason, so the number moves on purpose.
//
// **Raised 2026-11-19: boot 820 → 860 KB.** Measured that day: entry 277.6, CSS
// 14.1, `cards.json` 464.8, `sectors.json` 3.8, `freq.json` 88.9 — 849.2 KB, and
// `main` had failed CI on this line since at least 2026-11-14 (a360957, the build
// production runs, measures 848.2). Since 2026-09-26 the set grew by `cards.json`
// +44.5 (the corpus), the entry +32.6 and `freq`/`sectors` +30.4. The raise unblocks
// CI; it cuts nothing. `freq.json` is the largest piece that could load after first
// paint (BACKLOG), and the entry, at 277.6 of 280, is the ceiling that trips next.
//
// **Raised 2026-11-20: entry 280 → 285 KB.** It tripped as predicted. 3976dbb, the
// persona pass, measures entry 281.0 and boot set 852.6 (from 277.4 / 849.0 at
// 6afb9c9): about fifty defect fixes, three of them silent data loss, most of them
// on the boot path (the store, the matcher, the drills). The raise is the owner's
// call; it cuts nothing, and the boot set is still under its own line. Moving the
// restore and bulk-note code into the lazy chunks that use them is the way back.
//
// **Cut 2026-11-21: boot set 855.5 → 793.4 KB.** `freq.json` 89.0 → 26.6 KB by
// writing the ranks by position in `cards.json` instead of keyed by id
// (`src/lib/freq.ts`). It still loads before first paint, because the feed's first
// screen is sorted by it. The ceiling stays at 860: the room is the corpus's.
//
// Also fails if the persona seeder reached the bundle: `lib/devseed.ts` is gated
// on `import.meta.env.DEV` and CLAUDE.md asks for this grep by hand.
//
// And if the build stamp left `index.html` for a chunk (2026-11-30): compiled into the
// entry, it renamed the entry and the 14 chunks that import it on every deploy.
//
// **Heftskizzen (2026-12-16).** One file per level, fetched the first time the feed
// shows a word of that level, never before first paint, so never in the worker's
// install list. The 24-word pilot measured 48,649 bytes raw and 9,821 gzipped; the
// ceiling is for a whole level, and moves on purpose like the others.
//
// **Recordings (2026-12-22).** One file a level says which words can be heard and who says
// them, fetched the first time a word of that level is on screen: A1's is 15,773 bytes
// gzipped. The clips are fetched one at a time, when a learner presses for them, and
// counted as they ship, because an MP3 does not compress. The ceilings hold a clip to what
// a slow connection brings in a moment, and a level to what a phone can keep. Neither
// belongs in the worker's install list.
//
// **The IPA out of the boot (2026-12-25).** The pack 469.8 → 359.8 KB, the boot set 794.3 →
// 684.7, with no ceiling moved (src/data/pack.ts). The IPA rides in `data/detail/`, which
// had no line here, so weight moved out of the boot could have piled up unseen: it has one
// now. The largest, C1, measured 415 KB that day; a card costs its level about 110 bytes,
// and the ceiling is C1 with all of the ~3,750 cards still to come in Phase 1.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';

const DIST = 'dist';
const KB = 1024;
const BUDGET = {
  entryJs: 285 * KB,      // the script index.html names (280 until 2026-11-20)
  css: 16 * KB,
  lazyChunk: 64 * KB,     // any other script (the Anthropic SDK chunk is ~50)
  cards: 480 * KB,        // data/cards.pack.json (cards.json until 2026-11-23) — grows with the corpus
  boot: 860 * KB,         // entry + css + cards + sectors + freq: everything before first paint (820 until 2026-11-19)
  detailLevel: 832 * KB,  // data/detail/<level>.json, lazy: one level's IPA, definitions and examples
  heftLevel: 320 * KB,    // data/heft/<level>.json, lazy: one level's pictures
  voiceLevel: 64 * KB,    // data/voice/<level>.json, lazy: who says which word
  voiceClip: 16 * KB,     // the largest recording, on a press
  // One level's recordings, all of them, for offline use (10 MB until 2026-12-25). The bitrate is
  // the same, but A2 has 1,705 words to A1's 1,204, and longer ones.
  voiceClips: 12 * 1024 * KB,
};

const gz = (file: string) => gzipSync(readFileSync(file), { level: 9 }).length;
const kb = (n: number) => `${(n / KB).toFixed(1)} KB`;

if (!existsSync(join(DIST, 'index.html'))) {
  console.error('budget: no dist/index.html — run `npm run build` first');
  process.exit(2);
}

const html = readFileSync(join(DIST, 'index.html'), 'utf8');
const named = (re: RegExp) => [...html.matchAll(re)].map((m) => m[1].split('/assets/')[1]).filter(Boolean);
// `[^"]*`: a Vercel build serves from the root (`base: '/'`), so nothing precedes
// `/assets/`, and `+` found no entry in production's own page (2026-12-11).
const entry = named(/<script[^>]+src="([^"]*\/assets\/[^"]+\.js)"/g);
const styles = named(/<link[^>]+href="([^"]*\/assets\/[^"]+\.css)"/g);
const assets = readdirSync(join(DIST, 'assets'));

const rows: { what: string; size: number; limit: number }[] = [];
let boot = 0;
for (const f of entry) { const s = gz(join(DIST, 'assets', f)); boot += s; rows.push({ what: `entry ${f}`, size: s, limit: BUDGET.entryJs }); }
for (const f of styles) { const s = gz(join(DIST, 'assets', f)); boot += s; rows.push({ what: `css ${f}`, size: s, limit: BUDGET.css }); }
for (const f of assets.filter((a) => a.endsWith('.js') && !entry.includes(a))) {
  rows.push({ what: `chunk ${f}`, size: gz(join(DIST, 'assets', f)), limit: BUDGET.lazyChunk });
}
// The boot fetches the pack, not `cards.json` (2026-11-23, src/data/pack.ts): same rows,
// no repeated keys. The ceiling did not move. The room it frees is the corpus's.
const cards = gz(join(DIST, 'data', 'cards.pack.json'));
rows.push({ what: 'data/cards.pack.json', size: cards, limit: BUDGET.cards });
boot += cards + gz(join(DIST, 'data', 'sectors.json')) + gz(join(DIST, 'data', 'freq.json'));
rows.push({ what: 'boot set (before first paint)', size: boot, limit: BUDGET.boot });
for (const f of readdirSync(join(DIST, 'data', 'detail')).filter((x) => /^[A-C][12]\.json$/.test(x))) {
  rows.push({ what: `data/detail/${f}`, size: gz(join(DIST, 'data', 'detail', f)), limit: BUDGET.detailLevel });
}
const heftDir = join(DIST, 'data', 'heft');
for (const f of existsSync(heftDir) ? readdirSync(heftDir).filter((x) => /^[A-C][12]\.json$/.test(x)) : []) {
  rows.push({ what: `data/heft/${f}`, size: gz(join(heftDir, f)), limit: BUDGET.heftLevel });
}
const voiceDir = join(DIST, 'data', 'voice');
for (const f of existsSync(voiceDir) ? readdirSync(voiceDir).filter((x) => /^[A-C][12]\.json$/.test(x)) : []) {
  rows.push({ what: `data/voice/${f}`, size: gz(join(voiceDir, f)), limit: BUDGET.voiceLevel });
  const dir = join(voiceDir, f.slice(0, 2));
  const clips = readdirSync(dir).map((c) => ({ c, size: statSync(join(dir, c)).size })).sort((a, b) => b.size - a.size);
  rows.push({ what: `data/voice/${f.slice(0, 2)}/${clips[0].c}, the largest`, size: clips[0].size, limit: BUDGET.voiceClip });
  rows.push({ what: `data/voice/${f.slice(0, 2)}/, ${clips.length} clips`, size: clips.reduce((t, c) => t + c.size, 0), limit: BUDGET.voiceClips });
}

let failed = entry.length === 0 || styles.length === 0;
if (failed) console.error('budget: could not find the entry script or stylesheet in dist/index.html');
for (const r of rows) {
  const over = r.size > r.limit;
  if (over) failed = true;
  console.log(`${over ? 'OVER' : 'ok  '}  ${r.what.padEnd(44)} ${kb(r.size).padStart(10)}  / ${kb(r.limit)}`);
}

// The pictures and the recordings load on demand. In the worker's install list they would be
// on every learner's first launch, whether or not they ever see or hear one.
if (/BOOT_DATA\s*=\s*\[[^\]]*(?:heft|voice)/.test(readFileSync(join(DIST, 'sw.js'), 'utf8'))) {
  failed = true;
  console.error('budget: pictures or recordings are in the worker\'s install list; they load on demand');
}

// The page names the boot's data files so they arrive beside the bundle (vite.config.ts). One
// it names and the boot does not ask for would be downloaded for nothing, on every visit.
const early = [...html.matchAll(/<link rel="preload" as="fetch" crossorigin href="[^"]*\/(data\/[\w.-]+)">/g)].map((m) => m[1]).sort();
if (early.join() !== 'data/cards.pack.json,data/freq.json,data/sectors.json') { failed = true; console.error(`budget: index.html preloads ${early.join(', ') || 'nothing'}, not the boot's three data files`); }

// The worker keeps these screens by name (sw.js, `ROOMS`). A renamed view would be kept by
// nobody, and nothing else would say so until a learner opened it offline.
const rooms = [.../ROOMS\s*=\s*\[([^\]]*)\]/.exec(readFileSync(join(DIST, 'sw.js'), 'utf8'))?.[1].matchAll(/'([\w.-]+)\.js'/g) ?? []].map((m) => m[1]);
const gone = rooms.filter((r) => !assets.some((a) => new RegExp(`^${r}-[\\w-]{8}\\.js$`).test(a)));
if (!rooms.length || gone.length) { failed = true; console.error(`budget: the worker keeps screens this build does not have (${gone.join(', ') || 'none named'})`); }

const seeded = assets.filter((a) => a.endsWith('.js') && readFileSync(join(DIST, 'assets', a), 'utf8').includes('devseed'));
if (seeded.length) { failed = true; console.error(`budget: devseed is in the production bundle (${seeded.join(', ')})`); }

// The stamp is in the shell and nowhere else (vite.config.ts, `buildStamp`). `builtAt` is
// unique to a build, so finding it is never chance; the sha is looked for as a quoted
// literal, because seven hex digits can turn up by chance in minified code.
const stamp = JSON.parse(readFileSync(join(DIST, 'version.json'), 'utf8')) as { sha: string; builtAt: string };
const meta = (name: string) => new RegExp(`<meta name="${name}" content="([^"]*)"`).exec(html)?.[1];
if (meta('lexi-build') !== stamp.sha || meta('lexi-built-at') !== stamp.builtAt) {
  failed = true;
  console.error(`budget: index.html does not carry the stamp version.json reports (${stamp.sha}, ${stamp.builtAt})`);
}
const quoted = new RegExp(`["'\`]${stamp.sha}["'\`]`);
const stamped = assets.filter((a) => /\.(js|css)$/.test(a)).filter((a) => {
  const text = readFileSync(join(DIST, 'assets', a), 'utf8');
  return text.includes(stamp.builtAt) || (stamp.sha !== 'dev' && quoted.test(text));
});
if (stamped.length) { failed = true; console.error(`budget: the build stamp is compiled into ${stamped.join(', ')}; it belongs in index.html`); }

if (failed) { console.error('budget: FAIL'); process.exit(1); }
console.log('budget: PASS');
