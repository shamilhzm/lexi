// Render a chunk of Heftskizzen for review — the taste test and the blind test.
//
//   node scripts/heft/render.ts <chunk> [--out <dir>]
//
// Writes, under <dir>/<chunk>/ (default: $TMPDIR/heft):
//
//   sheet.png      the contact sheet: every picture at feed size (260 px), on the
//                  paper (#f4f1e8) on the left and on white on the right, labelled
//   small.png      the same pictures at 96 px, on paper and on dark (die Tafel)
//   look-N.png     nine at a time at twice feed size, to judge the line up close
//   blind/*.png    one 480 px picture per word, named by a hash and nothing else,
//                  for the blind recognition test
//   blind-key.json the hashes' answers; never shown to whoever takes the test
//
// macOS only: it rasterises with Quick Look (`qlmanage`) and resizes with `sips`.
// Quick Look renders SVG filters as WebKit does, which is what an iPhone draws.
import { mkdirSync, writeFileSync, rmSync, renameSync, existsSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { HEFT_FILTERS, HEFT_W, HEFT_H, heftLayers, inspectHeft } from '../../src/lib/heft.ts';
import { loadChunk, slug } from './chunks.ts';

const PAPER = '#f4f1e8';
const WHITE = '#ffffff';
const TAFEL = '#16181d';
const INK = '#2b3ea6';
const INK_DARK = '#aebbff';

const args = process.argv.slice(2);
const chunkName = args.find((a) => !a.startsWith('--'));
if (!chunkName) { console.error('usage: node scripts/heft/render.ts <chunk> [--out dir]'); process.exit(2); }
const outArg = args.indexOf('--out');
const OUT = resolve(outArg >= 0 ? args[outArg + 1] : join(process.env.TMPDIR ?? tmpdir(), 'heft'), chunkName);

const chunk = await loadChunk(chunkName);
const drawn = Object.entries(chunk.drawings);
let bad = 0;
for (const [id, inner] of drawn) {
  const r = inspectHeft(inner);
  if (r.errors.length) { bad++; console.error(`✗ ${id}: ${r.errors.slice(0, 3).join(' · ')}`); }
}
if (bad) process.exit(1);

rmSync(OUT, { recursive: true, force: true });
mkdirSync(join(OUT, 'blind'), { recursive: true });

/** Rasterise one SVG file to a PNG `px` wide at `dest`. */
function png(svgPath: string, px: number, dest: string) {
  const dir = join(OUT, '.ql');
  mkdirSync(dir, { recursive: true });
  execFileSync('qlmanage', ['-t', '-s', String(px), '-o', dir, svgPath], { stdio: 'ignore' });
  const made = join(dir, `${svgPath.split('/').pop()}.png`);
  if (!existsSync(made)) throw new Error(`qlmanage made nothing for ${svgPath}`);
  renameSync(made, dest);
}

const cell = (inner: string, x: number, y: number, ground: string, ink: string) =>
  `<svg x="${x}" y="${y}" width="${HEFT_W}" height="${HEFT_H}" viewBox="0 0 ${HEFT_W} ${HEFT_H}">`
  + `<rect width="${HEFT_W}" height="${HEFT_H}" fill="${ground}"/>${heftLayers(inner, { paper: ground, ink })}</svg>`;
const label = (text: string, x: number, y: number, fill: string) =>
  `<text x="${x}" y="${y}" font-family="-apple-system, Helvetica, sans-serif" font-size="11" fill="${fill}">${text.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text>`;

// The contact sheet: two halves side by side, so it is wider than it is tall (Quick
// Look crops a tall one to a square).
const COLS = 4;
const rows = Math.ceil(drawn.length / COLS);
const CW = HEFT_W; const CH = HEFT_H + 18;
const halfW = COLS * CW;
// Quick Look fills a square and crops the longer side, so every sheet is square.
const sheetW = halfW * 2 + 24; const sheetH = Math.max(rows * CH + 16, sheetW);
let body = `<rect width="${sheetW}" height="${sheetH}" fill="#e9e5d8"/>`;
for (const [half, ground] of [[0, PAPER], [1, WHITE]] as const) {
  const ox = half * (halfW + 24);
  body += `<rect x="${ox}" y="0" width="${halfW}" height="${rows * CH + 16}" fill="${ground}"/>`;
  drawn.forEach(([id, inner], i) => {
    const x = ox + (i % COLS) * CW; const y = 8 + Math.floor(i / COLS) * CH;
    body += cell(inner, x, y, ground, INK) + label(id.replace(/^voc:/, ''), x + 8, y + HEFT_H + 12, '#4d4f58');
  });
}
const sheet = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${sheetW} ${sheetH}" width="${sheetW}" height="${sheetH}"><defs>${HEFT_FILTERS}</defs>${body}</svg>`;
writeFileSync(join(OUT, 'sheet.svg'), sheet);
png(join(OUT, 'sheet.svg'), Math.round(sheetW * (260 / HEFT_W)), join(OUT, 'sheet.png'));

// Small: 96 px wide cells, paper above, die Tafel below.
const S = 96 / HEFT_W;
const sCols = Math.min(drawn.length, 8);
const sRows = Math.ceil(drawn.length / sCols);
const smallW = sCols * HEFT_W; const smallH = Math.max(sRows * HEFT_H * 2, smallW);
let sb = '';
drawn.forEach(([, inner], i) => {
  const x = (i % sCols) * HEFT_W; const y = Math.floor(i / sCols) * HEFT_H;
  sb += cell(inner, x, y, PAPER, INK) + cell(inner, x, y + sRows * HEFT_H, TAFEL, INK_DARK);
});
writeFileSync(join(OUT, 'small.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${smallW} ${smallH}" width="${smallW}" height="${smallH}"><defs>${HEFT_FILTERS}</defs><rect width="${smallW}" height="${smallH}" fill="${TAFEL}"/>${sb}</svg>`);
png(join(OUT, 'small.svg'), Math.round(smallW * S), join(OUT, 'small.png'));

// Look: pages of nine, three to a row at twice feed size, on paper — for judging the
// line up close.
for (let page = 0; page * 9 < drawn.length; page++) {
  const lc = 3; const lw = lc * HEFT_W; const lh = lw;
  let lb = `<rect width="${lw}" height="${lh}" fill="${PAPER}"/>`;
  drawn.slice(page * 9, page * 9 + 9).forEach(([, inner], i) => { lb += cell(inner, (i % lc) * HEFT_W, Math.floor(i / lc) * HEFT_H, PAPER, INK); });
  writeFileSync(join(OUT, `look-${page + 1}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${lw} ${lh}" width="${lw}" height="${lh}"><defs>${HEFT_FILTERS}</defs>${lb}</svg>`);
  png(join(OUT, `look-${page + 1}.svg`), lw * 2, join(OUT, `look-${page + 1}.png`));
}

// Blind: one picture per file on white, named by a hash of its markup.
const key: Record<string, string> = {};
for (const [id, inner] of drawn) {
  const h = createHash('sha256').update(inner).digest('hex').slice(0, 10);
  key[h] = id;
  const file = join(OUT, 'blind', `${h}.svg`);
  // Square board so Quick Look neither crops nor letterboxes unevenly.
  writeFileSync(file, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -20 ${HEFT_W} ${HEFT_W}" width="${HEFT_W}" height="${HEFT_W}"><defs>${HEFT_FILTERS}</defs><rect y="-20" width="${HEFT_W}" height="${HEFT_W}" fill="${WHITE}"/>${heftLayers(inner, { paper: WHITE, ink: INK })}</svg>`);
  png(file, 480, join(OUT, 'blind', `${h}.png`));
  rmSync(file);
}
writeFileSync(join(OUT, 'blind-key.json'), JSON.stringify(key, null, 1) + '\n');
rmSync(join(OUT, '.ql'), { recursive: true, force: true });

const sizes = drawn.map(([, inner]) => inner.length);
console.log(`${chunkName}: ${drawn.length} drawn, ${Object.keys(chunk.skips).length} skipped · inner ${Math.min(...sizes)}–${Math.max(...sizes)} bytes, mean ${Math.round(sizes.reduce((a, b) => a + b, 0) / sizes.length)}`);
console.log(`  ${join(OUT, 'sheet.png')}\n  ${join(OUT, 'small.png')}\n  ${join(OUT, 'blind')} (${readdirSync(join(OUT, 'blind')).length} files)`);
void slug;
