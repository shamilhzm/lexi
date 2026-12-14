// Docs audit: what a session needs to know before trusting a markdown file.
//
//   node scripts/docs-audit.ts            one row per tracked .md file
//   node scripts/docs-audit.ts --paths    also list each file's stale paths
//
// A *stale path* is a backticked repo path (`src/…`, `lib/…`, `scripts/…`) that names
// no file or folder in the tree. Each path is also tried under `src/` (the docs write
// `lib/exam.ts` for `src/lib/exam.ts`) and beside the doc itself (a README names its
// own folder's files), and a path git ignores is a build input, not stale. A path in a
// paragraph, or in a section whose heading or opening paragraph, says the thing is
// gone (removed, retired, went, moot) is reported as *marked*: the record may name what
// it removed.
//
// "Contents" is yes when the file has a `## Contents` heading. Anthropic's guidance
// for files Claude reads on demand is a contents list on anything over 100 lines, so
// that a partial read still shows what the file covers.
//
// Written 2026-12-12 for the docs pass (LESSONS: commit the instrument with the finding).

import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const showPaths = process.argv.includes('--paths');
const files = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard', '*.md'], { encoding: 'utf8' })
  .split('\n')
  .filter((f) => f && !f.startsWith('.claude/') && existsSync(f));

const PATH = /`((?:src|lib|views|components|data|scripts|mac|api|public|design|store)\/[A-Za-z0-9_./-]+)`/g;
const GONE = /\b(gone|removed|retired|deleted|went|was|were|no longer|dropped|replaced|superseded|moot|closed|vacant|until \d{4}|record|git history|at the tag)\b/i;

// Stricter, for a banner (a quote or italic note opening a section): "was" marks nothing.
const RETIRED = /\b(retired|removed|went|gone|superseded|moot|no longer|vacant)\b/i;

const ignored = (p: string) => {
  try { execFileSync('git', ['check-ignore', '-q', p]); return true; } catch { return false; }
};
const exists = (p: string, doc: string) =>
  [p, `src/${p}`, join(dirname(doc), p)].some((c) => existsSync(c.replace(/\/$/, '')) || ignored(c));

const rows: string[] = [];
let staleTotal = 0;
for (const f of files.sort()) {
  const text = readFileSync(f, 'utf8');
  const lines = text.split('\n');
  const stale: string[] = [];
  const marked: string[] = [];
  // Paragraphs, each knowing whether it or its section says the thing is gone.
  // A section is marked when its heading or opening paragraph says it is retired, and
  // every section under it inherits that (a retired doc's banner marks the whole doc).
  const markedAt: boolean[] = [];
  let sectionMarked = false;
  let sinceHeading = 99;
  for (const m of text.matchAll(/[^\n](?:[^\n]|\n(?!\s*\n))*/g)) {
    const para = m[0];
    const first = text.slice(0, m.index).split('\n').length;
    const h = para.trimStart().match(/^(?:> ?)?(#{1,6}) /);
    if (h) {
      const level = h[1].length;
      markedAt.length = level;
      sectionMarked = markedAt.some(Boolean) || GONE.test(para.split('\n')[0]);
      markedAt[level - 1] = sectionMarked;
      sinceHeading = 0;
    } else if (++sinceHeading === 1 && /^\s*[>*_]/.test(para) && RETIRED.test(para.slice(0, 120))) {
      sectionMarked = true;
      markedAt[markedAt.length - 1] = true;
    }
    const marked_ = sectionMarked || GONE.test(para);
    para.split('\n').forEach((line, k) => {
      for (const m of line.matchAll(PATH)) {
        const p = m[1];
        if (p.includes('*') || exists(p, f)) continue;
        (marked_ ? marked : stale).push(`${first + k}: ${p}`);
      }
    });
  }
  staleTotal += stale.length;
  const contents = /^## Contents\s*$/m.test(text) ? 'yes' : lines.length > 100 ? 'NO' : '-';
  rows.push(
    `${f.padEnd(38)} ${String(lines.length).padStart(5)} ${(Buffer.byteLength(text) / 1024).toFixed(1).padStart(6)}  ${contents.padEnd(3)} ${String(stale.length).padStart(5)} ${String(marked.length).padStart(6)}`,
  );
  if (showPaths) for (const s of stale) rows.push(`    stale  ${s}`);
}
console.log(`${'file'.padEnd(38)} ${'lines'.padStart(5)} ${'KB'.padStart(6)}  toc ${'stale'.padStart(5)} ${'marked'.padStart(6)}`);
console.log(rows.join('\n'));
console.log(`\n${files.length} files, ${staleTotal} stale paths`);
