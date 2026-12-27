// Build the library: public/data/library/<id>.json, one file a book, and the shelf's
// index in src/data/library-index.ts.
//
//   node scripts/library/build.ts            → report only
//   node scripts/library/build.ts --write    → write the files
//   node scripts/library/build.ts --spelling → print every ß word, changed and kept
//   … --shipped → take the pages from public/data/library, not the source files: enough to
//                 measure the shelf again after new cards, with nothing to download
//
// A book is a list of pages of about 300 words, cut at paragraph ends, or at a sentence
// end inside a paragraph longer than a page. Each page is one screen of reading and one
// thing to have finished, and the reader measures only the page it shows.
//
// `reach` is measured with the app's own matcher: the share of a book's content words
// that are cards at or below each level. It is what a learner who knows everything up to
// that level would know, and it orders the shelf.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { BOOKS, HEADS, type Book } from './books.ts';
import { modern } from './spelling.ts';
import { registerWords } from '../../src/data/index.ts';
import { primeFreq, ranksOrThrow } from '../../src/lib/freq.ts';
import { setInflections } from '../../src/lib/inflections.ts';
import { coverageOf } from '../../src/lib/coverage.ts';
import { ALL_LEVELS, type Word } from '../../src/types.ts';

const PAGE = 300;
const write = process.argv.includes('--write');
const shipped = process.argv.includes('--shipped');
const spelling = new Map<string, string>();

interface Page { h?: string; p: string[] }

const words = (s: string) => s.match(/\p{L}+(?:[-’']\p{L}+)*/gu)?.length ?? 0;
const tidy = (s: string) => s
  .replace(/\[(?:Illustration[^\]]*|\d+)\]/g, '')
  .replace(/(?<![\p{L}\d])=(\p{L}[^=]*)=/gu, '$1')
  .replace(/[_~+](?=\S)([^_~+]+?)(?<=\S)[_~+]/g, '$1')
  .replace(/\s*--\s*/g, ' – ').replace(/—/g, ' – ')
  .replace(/>>/g, '»').replace(/<</g, '«')
  .replace(/\s+/g, ' ').trim();

function sections(b: Book): { h?: string; paras: string[] }[] {
  const raw = readFileSync(`scripts/library/data/${b.pg}.txt`, 'utf8').replace(/\r/g, '');
  const body = raw.slice(raw.indexOf('*** START OF')).split('\n').slice(1);
  const stop = body.findIndex((l) => l.startsWith('*** END OF'));
  const lines = body.slice(0, stop);
  // The last match of the opening line, when it also appears in a table of contents.
  let from = -1;
  lines.forEach((l, i) => { if (b.start.test(l.trim()) && (from < 0 || i - from < 60)) from = i; });
  if (from < 0) throw new Error(`${b.id}: the opening line is not in the file`);
  let to = lines.length;
  if (b.end) { const k = lines.findIndex((l, i) => i > from && b.end!.test(l.trim())); if (k > 0) to = k; }
  const toc = new Set(b.toc ? lines.slice(0, from).map((l) => /^(\S.*?)\s{2,}\d+$/.exec(l.trim())?.[1]).filter(Boolean) as string[] : []);
  const out: { h?: string; paras: string[] }[] = [{ paras: [] }];
  let para: string[] = [];
  const flush = () => {
    if (!para.length) return;
    const text = tidy(modern(para.join(' '), spelling));
    const line = para.join(' ').trim();
    const isHead = para.length <= 2 && (b.heading?.test(line) || toc.has(line.replace(/\.$/, '')));
    para = [];
    if (!text || /^[*\s–.]+$/.test(text)) return;
    if (isHead) {
      const last = out[out.length - 1];
      if (last.h && !last.paras.length) last.h += ` · ${text}`;   // *ERSTES KAPITEL* over its own title
      else out.push({ h: b.toc ? text.replace(/\.$/, '') : text, paras: [] });
    } else out[out.length - 1].paras.push(text);
  };
  for (const l of lines.slice(from, to)) { if (l.trim()) para.push(l.trim()); else flush(); }
  flush();
  const all = out.filter((s) => s.paras.length).map((s) => (s.h ? { ...s, h: HEADS[s.h] ?? s.h } : s));
  if (!b.pick) return all;
  return b.pick.map((name) => {
    const [h, shown = h] = name.split('=');
    const s = all.find((x) => x.h === h);
    if (!s) throw new Error(`${b.id}: no section called “${h}”. There is: ${all.map((x) => x.h).join(' | ')}`);
    return { ...s, h: shown };
  });
}

const SENTENCE = /(?<=[.!?…]["«»“”’)]?)\s+(?=["«»„“(]?\p{Lu})/u;

function pages(b: Book): Page[] {
  const out: Page[] = [];
  for (const s of sections(b)) {
    let page: Page = { ...(s.h ? { h: s.h } : {}), p: [] };
    let n = 0;
    const push = () => { if (page.p.length) out.push(page); page = { p: [] }; n = 0; };
    for (const para of s.paras) {
      const chunks: string[] = [];
      if (words(para) > PAGE * 1.3) {
        let cur = '';
        for (const sent of para.split(SENTENCE)) {
          if (cur && words(cur) + words(sent) > PAGE) { chunks.push(cur); cur = sent; } else cur = cur ? `${cur} ${sent}` : sent;
        }
        if (cur) chunks.push(cur);
      } else chunks.push(para);
      for (const c of chunks) {
        const w = words(c);
        if (n && n + w > PAGE * 1.25) push();
        page.p.push(c); n += w;
        if (n >= PAGE) push();
      }
    }
    // A last page of a few lines joins the one before it, inside the same section.
    if (page.p.length && n < 60 && !page.h && out.length) { out[out.length - 1].p.push(...page.p); page = { p: [] }; }
    push();
  }
  return out;
}

const corpus: Word[] = JSON.parse(readFileSync('public/data/vocab.json', 'utf8'));
registerWords(corpus.filter((w) => w.kind !== 'grammar'));
primeFreq(ranksOrThrow(JSON.parse(readFileSync('public/data/freq.json', 'utf8')), corpus));
setInflections(JSON.parse(readFileSync('public/data/inflections.json', 'utf8')));

const rows: string[] = [];
if (write) mkdirSync('public/data/library', { recursive: true });
const shelf = BOOKS.map((b) => {
  const ps: Page[] = shipped ? JSON.parse(readFileSync(`public/data/library/${b.id}.json`, 'utf8')).pages : pages(b);
  const text = ps.flatMap((p) => p.p).join('\n');
  // A sample of evenly spaced pages keeps a novel from taking minutes to measure.
  const step = Math.max(1, Math.floor(ps.length / 40));
  const sample = ps.filter((_, i) => i % step === 0).flatMap((p) => p.p).join('\n');
  const cov = coverageOf(sample, { stateOf: () => 'new' });
  const reach = ALL_LEVELS.map((_, li) => {
    const hit = cov.tokens.filter((t) => t.counted && t.word && ALL_LEVELS.indexOf(t.word.level) <= li).length;
    return Math.round((hit / Math.max(1, cov.counted)) * 100);
  });
  if (write) writeFileSync(`public/data/library/${b.id}.json`, JSON.stringify({ id: b.id, pages: ps }));
  return { b, ps, n: words(text), reach };
}).sort((x, y) => (y.reach[3] - x.reach[3]) || (x.n - y.n));
for (const { b, ps, n, reach } of shelf) {
  console.log(`${b.id.padEnd(16)} ${String(n).padStart(7)} words ${String(ps.length).padStart(4)} pages  reach ${reach.join(' ')}  ${ps.filter((p) => p.h).length} headed`);
  rows.push(`  { id: ${JSON.stringify(b.id)}, title: ${JSON.stringify(b.title)}, en: ${JSON.stringify(b.en)}, author: ${JSON.stringify(b.author)}, died: ${b.died}, year: ${b.year}, kind: ${JSON.stringify(b.kind)}, words: ${n}, pages: ${ps.length}, reach: [${reach.join(', ')}],\n    why: ${JSON.stringify(b.why)} },`);
}
if (process.argv.includes('--spelling')) {
  const ch = [...spelling].filter(([a, z]) => a !== z).map(([, z]) => z).sort();
  const kept = [...spelling].filter(([a, z]) => a === z).map(([a]) => a).sort();
  console.log(`\nCHANGED ${ch.length}\n${ch.join(' ')}\n\nKEPT ${kept.length}\n${kept.join(' ')}`);
}
if (write) {
  writeFileSync('src/data/library-index.ts', `// Generated by scripts/library/build.ts. Don't edit: run it with --write.
//
// The library's shelf: public-domain books, easiest first by \`reach\`, the share of a
// book's content words that are Lexi cards at or below A1, A2, B1, B2, C1 and C2.
export interface ShelfBook {
  id: string; title: string; en: string; author: string; died: number; year: number; kind: string;
  words: number; pages: number; reach: readonly number[]; why: string;
}
export const SHELF: readonly ShelfBook[] = [
${rows.join('\n')}
];
`);
  console.log('wrote public/data/library and src/data/library-index.ts');
}
