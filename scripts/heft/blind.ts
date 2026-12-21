// Lays out one blind round for a chunk: the hash-named PNGs each fresh tester opens, in
// batches, and the confusable pairs, for every drawing with no test as it is now.
//
//   node scripts/heft/render.ts <chunk> --out <dir>      first: writes <dir>/<chunk>/blind/
//   node scripts/heft/blind.ts <chunk> --out <dir> [--round 1] [--batch 9] [--retest 'das Auto|fahren'] [--again 'der Mond|der Stern']
//
// --retest shows a pair again with the drawings unchanged, for a pair tester whose own
// reason contradicts its answer (it swapped A and B). Both tries stay in the log.
//
// Writes <dir>/<chunk>-r<round>/b<n>/<sha>.png, pairs/p<n>-A.png and -B.png, and plan.json
// (the batches, which picture is A and which B, and the key from hash to card). Pair
// partners never share a batch, so no tester sees both words of a pair on its own.
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { assess, label, shaOf } from './qa.ts';
import { chunkNames, loadChunk, HERE } from './chunks.ts';
// --again shows single drawings again unchanged, for a singles tester that swapped its own
// keys (LESSONS, 2026-12-20): every try stays in the log.

const args = process.argv.slice(2);
const opt = (name: string, dflt: string) => { const i = args.indexOf(`--${name}`); return i >= 0 ? args[i + 1] : dflt; };
const chunk = args.find((a, i) => !a.startsWith('--') && !(i > 0 && args[i - 1].startsWith('--')));
const out = opt('out', '');
if (!chunk || !out) { console.error('usage: node scripts/heft/blind.ts <chunk> --out <dir> [--round n] [--batch n]'); process.exit(2); }
const round = Number(opt('round', '1'));
const size = Number(opt('batch', '9'));

const names = chunkNames().filter((n) => !n.startsWith('_'));
const where = new Map<string, { chunk: string; sha: string }>();
for (const n of names) for (const [id, inner] of Object.entries((await loadChunk(n)).drawings)) where.set(id, { chunk: n, sha: shaOf(inner) });
const verdicts = new Map((await assess()).map((v) => [v.id, v]));
// --again and --retest name words bare. Each resolves to the one drawn card with that
// term, this chunk's first; none or two stops the round (LESSONS, 2026-12-21: these once
// spelled `voc:A1:`, and an A2 word matched nothing and was left out without a word).
const idOf = (word: string) => {
  const hits = [...where.keys()].filter((id) => id.split(':').slice(2).join(':') === word.trim());
  const here = hits.filter((id) => where.get(id)!.chunk === chunk);
  const pick = here.length === 1 ? here : hits;
  if (pick.length !== 1) throw new Error(`${word.trim()}: ${pick.length ? 'drawn at two levels' : 'no drawing has this word'}`);
  return pick[0];
};
const again = opt('again', '').split('|').filter(Boolean).map(idOf);
const retest = opt('retest', '').split(';').filter(Boolean).map((p) => p.split('|').map(idOf).sort().join('|'));
const png = (id: string) => {
  const w = where.get(id)!;
  const f = join(out, w.chunk, 'blind', `${w.sha}.png`);
  if (!existsSync(f)) throw new Error(`no ${f}: render ${w.chunk} first`);
  return f;
};

// Singles: drawings of this chunk never tested as they are now.
const mine = [...where].filter(([, w]) => w.chunk === chunk).map(([id]) => id);
const singles = mine.filter((id) => again.includes(id) || !verdicts.get(id)?.tries.some((t) => t.sha === where.get(id)!.sha));

// Pairs: both words drawn, one of them here, not yet tested with both drawings as they are.
const pairs: [string, string][] = JSON.parse(readFileSync(join(HERE, 'qa', 'pairs.json'), 'utf8')).pairs;
const partner = new Map<string, Set<string>>();
for (const [a, b] of pairs) { partner.set(a, (partner.get(a) ?? new Set()).add(b)); partner.set(b, (partner.get(b) ?? new Set()).add(a)); }
const due = pairs.filter(([a, b]) => where.has(a) && where.has(b) && (where.get(a)!.chunk === chunk || where.get(b)!.chunk === chunk)
  && (retest.includes([a, b].sort().join('|'))
    || !verdicts.get(a)?.pairs.some((p) => p.with === b && p.sha === where.get(a)!.sha && p.withSha === where.get(b)!.sha)));

// Batches: in hash order (an order that says nothing about the words), each word to the
// smallest batch that holds none of its partners; a word no batch can take opens a new
// one (LESSONS, 2026-12-20: a small round once put every pair in its one batch).
const n = Math.max(1, Math.ceil(singles.length / size));
const batches: string[][] = Array.from({ length: n }, () => []);
for (const id of [...singles].sort((a, b) => where.get(a)!.sha.localeCompare(where.get(b)!.sha))) {
  const ok = batches.filter((b) => b.length < size + 1 && !b.some((x) => partner.get(id)?.has(x)));
  if (ok.length) ok.sort((a, b) => a.length - b.length)[0].push(id);
  else batches.push([id]);
}

const dir = join(out, `${chunk}-r${round}`);
rmSync(dir, { recursive: true, force: true });
const key: Record<string, string> = {};
batches.forEach((b, i) => {
  mkdirSync(join(dir, `b${i + 1}`), { recursive: true });
  for (const id of b) { copyFileSync(png(id), join(dir, `b${i + 1}`, `${where.get(id)!.sha}.png`)); key[where.get(id)!.sha] = id; }
});
const pairPlan: Record<string, { A: string; B: string; words: [string, string] }> = {};
due.forEach(([a, b], i) => {
  const [A, B] = where.get(a)!.sha < where.get(b)!.sha ? [a, b] : [b, a];
  const p = `p${i + 1}`;
  mkdirSync(join(dir, 'pairs'), { recursive: true });
  copyFileSync(png(A), join(dir, 'pairs', `${p}-A.png`)); copyFileSync(png(B), join(dir, 'pairs', `${p}-B.png`));
  key[where.get(A)!.sha] = A; key[where.get(B)!.sha] = B;
  // The words are given in the pair's own order, not in A/B order.
  pairPlan[p] = { A: where.get(A)!.sha, B: where.get(B)!.sha, words: [label(a), label(b)] };
});
writeFileSync(join(dir, 'plan.json'), `${JSON.stringify({ chunk, round, batches: batches.map((b) => b.map((id) => where.get(id)!.sha)), pairs: pairPlan, key }, null, 1)}\n`);
console.log(`${chunk} round ${round}: ${singles.length} singles in ${batches.length} batches (${batches.map((b) => b.length).join(', ')}), ${due.length} pairs → ${dir}`);
