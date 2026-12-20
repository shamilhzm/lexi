// The gender-colour gate (docs/PICTOGRAMS.md, Part II). No pencil may predict the
// article: Lexi colours der, die and das with highlighters, so a pencil that leaned
// towards one article would teach a rule the picture never meant.
//
//   node scripts/heft/gender.ts [chunk ...]      default: every chunk
//
// For every noun it measures how much of each pencil the picture lays down (the area
// of its fills, and the length × width of its strokes) and calls the largest the
// picture's dominant pencil. It prints the article × dominant-pencil table per chunk
// and for the batch, and a leave-one-out test: predict each noun's article from the
// other nouns that share its dominant pencil. If that beats the base rate (always
// guess the commonest article) by 10 points or more over 30 nouns or more, the batch
// leans and the script exits 1. Below 30 nouns the table is printed and read by eye.
import { readFileSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PENCILS, PENCIL_NAME } from '../../src/lib/heft.ts';
import { loadChunk, chunkNames } from './chunks.ts';

type Pt = [number, number];
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '../..');
const HEX = new Set<string>(Object.values(PENCILS));

/** Flatten a path into subpaths of points (8 steps per curve). */
function flatten(d: string): Pt[][] {
  const tok = d.match(/[MLHVCSQTZ]|-?\d+(?:\.\d+)?/g) ?? [];
  const subs: Pt[][] = []; let cur: Pt[] = []; let x = 0; let y = 0; let cmd = ''; let i = 0;
  let lastCtrl: Pt | null = null;
  const bez = (p: Pt[], t: number): Pt => {
    while (p.length > 1) p = p.slice(1).map((q, k) => [p[k][0] + (q[0] - p[k][0]) * t, p[k][1] + (q[1] - p[k][1]) * t] as Pt);
    return p[0];
  };
  const curve = (ctrl: Pt[]) => { for (let s = 1; s <= 8; s++) cur.push(bez([[x, y], ...ctrl], s / 8)); };
  const N: Record<string, number> = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, Z: 0 };
  while (i < tok.length) {
    if (/^[A-Z]$/.test(tok[i])) cmd = tok[i++];
    if (cmd === 'Z') { if (cur.length) { subs.push(cur); cur = [cur[0]]; [x, y] = cur[0]; } lastCtrl = null; continue; }
    const v = tok.slice(i, i + N[cmd]).map(Number); i += N[cmd];
    if (cmd === 'M') { if (cur.length > 1) subs.push(cur); cur = [[v[0], v[1]]]; [x, y] = [v[0], v[1]]; cmd = 'L'; lastCtrl = null; continue; }
    if (cmd === 'L' || cmd === 'T') { cur.push([v[0], v[1]]); lastCtrl = null; }
    else if (cmd === 'H') { cur.push([v[0], y]); lastCtrl = null; }
    else if (cmd === 'V') { cur.push([x, v[0]]); lastCtrl = null; }
    else if (cmd === 'C') { curve([[v[0], v[1]], [v[2], v[3]], [v[4], v[5]]]); lastCtrl = [v[2], v[3]]; }
    else if (cmd === 'S') { const r: Pt = lastCtrl ? [2 * x - lastCtrl[0], 2 * y - lastCtrl[1]] : [x, y]; curve([r, [v[0], v[1]], [v[2], v[3]]]); lastCtrl = [v[0], v[1]]; }
    else if (cmd === 'Q') { curve([[v[0], v[1]], [v[2], v[3]]]); lastCtrl = null; }
    const last = cur[cur.length - 1]; [x, y] = last;
  }
  if (cur.length > 1) subs.push(cur);
  return subs;
}
const shoelace = (p: Pt[]) => p.reduce((a, q, k) => { const r = p[(k + 1) % p.length]; return a + q[0] * r[1] - r[0] * q[1]; }, 0) / 2;
const inside = (pt: Pt, poly: Pt[]) => {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i]; const [xj, yj] = poly[j];
    if ((yi > pt[1]) !== (yj > pt[1]) && pt[0] < ((xj - xi) * (pt[1] - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};
/** A path's filled area under the nonzero rule, near enough: a subpath inside a larger
 *  one and wound against it is a hole; any other subpath adds (a mirrored twin is
 *  wound against its original but lies beside it, not inside). */
function fillArea(subs: Pt[][]): number {
  const areas = subs.map(shoelace);
  return subs.reduce((sum, p, i) => {
    const host = subs.findIndex((q, j) => j !== i && Math.abs(areas[j]) > Math.abs(areas[i]) && inside(p[0], q));
    const hole = host >= 0 && Math.sign(areas[host]) !== Math.sign(areas[i]);
    return sum + (hole ? -1 : 1) * Math.abs(areas[i]);
  }, 0);
}
const length = (p: Pt[]) => p.slice(1).reduce((a, q, k) => a + Math.hypot(q[0] - p[k][0], q[1] - p[k][1]), 0);

/** Pencil → amount laid down, in board units². */
export function pencilAmounts(inner: string): Record<string, number> {
  const out: Record<string, number> = {};
  const add = (hex: string | undefined, v: number) => { if (hex && HEX.has(hex) && v > 0) out[hex] = (out[hex] ?? 0) + v; };
  const stack: Record<string, string>[] = [];
  for (const m of inner.matchAll(/<(\/?)([a-z]+)((?:\s[a-z-]+="[^"]*")*)\s*(\/?)>/g)) {
    const [, close, tag, attrStr, self] = m;
    if (close) { stack.pop(); continue; }
    const a: Record<string, string> = Object.fromEntries([...attrStr.matchAll(/\s([a-z-]+)="([^"]*)"/g)].map((x) => [x[1], x[2]]));
    const inherit = (k: string) => a[k] ?? [...stack].reverse().find((s) => s[k] !== undefined)?.[k];
    if (tag === 'g') { if (!self) stack.push(a); continue; }
    const fill = inherit('fill'); const stroke = inherit('stroke'); const sw = Number(inherit('stroke-width') ?? 0);
    const num = (k: string) => Number(a[k]);
    if (tag === 'rect') { add(fill, num('width') * num('height')); add(stroke, 2 * (num('width') + num('height')) * sw); }
    else if (tag === 'circle') { add(fill, Math.PI * num('r') ** 2); add(stroke, 2 * Math.PI * num('r') * sw); }
    else if (tag === 'ellipse') {
      const [rx, ry] = [num('rx'), num('ry')];
      add(fill, Math.PI * rx * ry); add(stroke, Math.PI * (3 * (rx + ry) - Math.sqrt((3 * rx + ry) * (rx + 3 * ry))) * sw);
    } else if (tag === 'path') {
      const subs = flatten(a.d ?? '');
      add(fill, fillArea(subs));
      add(stroke, subs.reduce((s, p) => s + length(p), 0) * sw);
    }
  }
  return out;
}

export function dominant(inner: string): { pencil: string | null; share: number } {
  const amt = pencilAmounts(inner);
  const total = Object.values(amt).reduce((a, b) => a + b, 0);
  const top = Object.entries(amt).sort((a, b) => b[1] - a[1])[0];
  return top ? { pencil: PENCIL_NAME[top[0]], share: top[1] / total } : { pencil: null, share: 0 };
}

export interface Row { id: string; article: string; pencil: string; share: number }

/** The article × dominant-pencil table and the leave-one-out test, as printable lines. */
export function genderTable(rows: Row[], title: string): { lines: string[]; lift: number; n: number; leans: boolean } {
  const arts = ['der', 'die', 'das'];
  const pencils = [...new Set(rows.map((r) => r.pencil))].sort();
  const count = (a: string, p: string) => rows.filter((r) => r.article === a && r.pencil === p).length;
  const lines = [`${title}: ${rows.length} nouns`];
  lines.push(`  ${'pencil'.padEnd(10)}${arts.map((a) => a.padStart(5)).join('')}`);
  for (const p of pencils) lines.push(`  ${p.padEnd(10)}${arts.map((a) => String(count(a, p) || '·').padStart(5)).join('')}`);
  lines.push(`  ${'all'.padEnd(10)}${arts.map((a) => String(rows.filter((r) => r.article === a).length).padStart(5)).join('')}`);
  // Leave one out for the pencil: the majority article among the other nouns with the
  // same pencil, else the commonest article. The base rate is the constant guess, the
  // commonest article over all the nouns: a constant learns nothing, and holding one noun
  // out only biases it against that noun's class (LESSONS, 2026-12-20).
  const majority = (rs: Row[]) => {
    const c = arts.map((a) => [a, rs.filter((r) => r.article === a).length] as const).sort((x, y) => y[1] - x[1]);
    return c[0][1] > c[1][1] ? c[0][0] : null;
  };
  const tally = arts.map((a) => [a, rows.filter((r) => r.article === a).length] as const).sort((x, y) => y[1] - x[1]);
  const common = tally[0]?.[0] ?? 'der'; const base = tally[0]?.[1] ?? 0;
  let hit = 0;
  rows.forEach((r, i) => {
    const same = rows.filter((o, k) => k !== i && o.pencil === r.pencil);
    const guess = (same.length ? majority(same) : null) ?? common;
    if (guess === r.article) hit++;
  });
  const n = rows.length;
  const lift = n ? (hit - base) / n : 0;
  lines.push(`  leave-one-out: pencil predicts ${hit}/${n}, base rate ${base}/${n}, lift ${(lift * 100).toFixed(0)} points`);
  const near = [['sky', 'der'], ['coral', 'die'], ['leaf', 'das']].map(([p, a]) => `${p}→${a} ${count(a, p)}/${rows.filter((r) => r.pencil === p).length}`);
  lines.push(`  next to a highlighter: ${near.join(' · ')}`);
  return { lines, lift, n, leans: n >= 30 && lift >= 0.1 };
}

/** Every card's article, from the corpus. */
export function cardGenders(): Map<string, string> {
  const vocab = JSON.parse(readFileSync(join(ROOT, 'public/data/vocab.json'), 'utf8'));
  const cards: { id: string; gender?: string }[] = Array.isArray(vocab) ? vocab : Object.values(vocab);
  return new Map(cards.map((c) => [c.id, c.gender ?? '']));
}

/** One row per noun in a set of drawings: its article and its dominant pencil. */
export function genderRows(drawings: Record<string, string>, gender: Map<string, string>): Row[] {
  const rows: Row[] = [];
  for (const [id, inner] of Object.entries(drawings)) {
    const article = gender.get(id) ?? '';
    if (!['der', 'die', 'das'].includes(article)) continue;
    const dom = dominant(inner);
    if (dom.pencil) rows.push({ id, article, pencil: dom.pencil, share: dom.share });
  }
  return rows;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const gender = cardGenders();
  const names = process.argv.slice(2).length ? process.argv.slice(2) : chunkNames().filter((n) => !n.startsWith('_'));
  const all: Row[] = [];
  let leans = false;
  for (const name of names) {
    const rows = genderRows((await loadChunk(name)).drawings, gender);
    for (const r of rows) console.log(`  ${r.article} ${r.id.replace(/^voc:[A-C][12]:\S+ /, '').padEnd(16)} ${r.pencil.padEnd(9)} ${(r.share * 100).toFixed(0)}%`);
    const t = genderTable(rows, `chunk ${name}`);
    console.log(`\n${t.lines.join('\n')}`);
    leans ||= t.leans;
    all.push(...rows);
  }
  if (names.length > 1) {
    const t = genderTable(all, 'batch');
    console.log(`\n${t.lines.join('\n')}`);
    leans ||= t.leans;
  }
  if (leans) { console.error('\n✗ a pencil predicts the article. Recolour before shipping.'); process.exit(1); }
}
