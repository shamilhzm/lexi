// Build the Heftskizzen the app ships (docs/PICTOGRAMS.md, Part II).
//
//   node scripts/heft/build.ts            write public/data/heft/
//   node scripts/heft/build.ts --check    exit 1 if the files there are not what it would write
//
// A word ships only if the blind gate passed its drawing as it is now (`assess` in
// qa.ts), and only once `validateHeft` passes it, the check the app repeats before it
// sets the markup as SVG. Writes one file per level (card id → stored markup), an
// index of the levels and their counts, and the licence. Prints each file's size, raw
// and gzipped, because the level files load on the feed.
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { validateHeft } from '../../src/lib/heft.ts';
import { loadChunk, chunkNames } from './chunks.ts';
import { assess, label } from './qa.ts';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '../..');
const OUT = join(ROOT, 'public/data/heft');
const CHECK = process.argv.includes('--check');

const LICENSE = `Lexi Heftskizzen: public/data/heft/*.json

These pictures are original drawings made for Lexi by an AI model (authoring sessions
with Anthropic's Claude, drawing in code with the kit in scripts/heft/ and following
docs/PICTOGRAMS.md, Part II), checked by a validator and by blind recognition with
fresh AI testers. They are AI-generated; no rights are claimed in them.

To the extent possible under law, the Lexi contributors have waived all copyright and
related or neighbouring rights to these pictures: CC0 1.0 Universal,
https://creativecommons.org/publicdomain/zero/1.0/

Provenance per chunk: scripts/heft/draw/<chunk>.ts (the drawing),
scripts/heft/qa/<chunk>.meta.json (author and brief) and <chunk>.qa.json (every test).
`;

const verdicts = await assess();
const passed = new Map(verdicts.filter((v) => v.status === 'passed').map((v) => [v.id, v]));
const levels: Record<string, Record<string, string>> = {};
let refused = 0;
for (const name of chunkNames().filter((n) => !n.startsWith('_'))) {
  const chunk = await loadChunk(name);
  for (const [id, inner] of Object.entries(chunk.drawings)) {
    if (!passed.has(id)) continue;
    const errs = validateHeft(inner);
    if (errs.length) { console.error(`✗ ${id}: ${errs.join('; ')}`); refused++; continue; }
    const level = /^[a-z]+:([A-C][12]):/.exec(id)?.[1];
    if (!level) { console.error(`✗ ${id}: no level in the id`); refused++; continue; }
    (levels[level] ??= {})[id] = inner;
  }
}
if (refused) { console.error(`heft: ${refused} passed drawing(s) no longer validate; nothing written`); process.exit(1); }

const files: Record<string, string> = { 'LICENSE.txt': LICENSE };
const sorted = Object.keys(levels).sort();
for (const l of sorted) {
  const ids = Object.keys(levels[l]).sort();
  files[`${l}.json`] = JSON.stringify(Object.fromEntries(ids.map((id) => [id, levels[l][id]]))) + '\n';
}
files['index.json'] = JSON.stringify({ levels: Object.fromEntries(sorted.map((l) => [l, Object.keys(levels[l]).length])) }) + '\n';

const open = verdicts.filter((v) => v.status === 'failed' || v.status === 'untested');
if (CHECK) {
  const have = existsSync(OUT) ? readdirSync(OUT) : [];
  const stale = Object.keys(files).filter((f) => !existsSync(join(OUT, f)) || readFileSync(join(OUT, f), 'utf8') !== files[f]);
  const extra = have.filter((f) => !(f in files));
  if (stale.length || extra.length) {
    console.error(`heft: public/data/heft/ is not what the build writes (${[...stale, ...extra].join(', ')}). Run node scripts/heft/build.ts`);
    process.exit(1);
  }
  console.log('heft: public/data/heft/ is current');
} else {
  rmSync(OUT, { recursive: true, force: true });
  mkdirSync(OUT, { recursive: true });
  for (const [f, text] of Object.entries(files)) writeFileSync(join(OUT, f), text);
  for (const f of Object.keys(files).filter((x) => x.endsWith('.json'))) {
    const raw = Buffer.byteLength(files[f]);
    const gz = gzipSync(files[f], { level: 9 }).length;
    console.log(`  ${f.padEnd(12)} ${String(raw).padStart(9)} bytes   ${String(gz).padStart(8)} gzipped`);
  }
  console.log(`heft: ${passed.size} pictures shipped${open.length ? `; held back, not passed: ${open.map((v) => label(v.id)).join(', ')}` : ''}`);
}
