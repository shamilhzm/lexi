// What a level's Heftskizzen cover: every card of the level is drawn in a chunk, skipped
// in one with a code and a reason, or skipped by its part of speech (H7). Lists the cards
// that are none of these, by field, so no word is forgotten.
//
//   node scripts/heft/coverage.ts [A1] [--list]
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { chunkNames, loadChunk, HERE } from './chunks.ts';
import { assess } from './qa.ts';

/** Parts of speech that are skipped without a line in a chunk, and their code. */
export const SKIP_BY_POS: Record<string, string> = {
  pronoun: 'FUNCTION', conjunction: 'FUNCTION', particle: 'FUNCTION', interjection: 'FUNCTION',
  number: 'NUMBER', phrase: 'PHRASE',
};

const args = process.argv.slice(2);
const level = args.find((a) => /^[A-C][12]$/.test(a)) ?? 'A1';
const vocab = JSON.parse(readFileSync(join(HERE, '../../public/data/vocab.json'), 'utf8'));
const cards: { id: string; en: string; pos: string; field?: string; kind?: string }[] = (Array.isArray(vocab) ? vocab : Object.values(vocab))
  .filter((c: { id: string; kind?: string }) => c.id.startsWith(`voc:${level}:`) && c.kind !== 'grammar');

const drawn = new Set<string>(); const skipped = new Map<string, string>();
for (const n of chunkNames().filter((x) => !x.startsWith('_'))) {
  const c = await loadChunk(n);
  for (const id of Object.keys(c.drawings)) drawn.add(id);
  for (const [id, s] of Object.entries(c.skips)) skipped.set(id, s.code);
}
const verdicts = new Map((await assess()).map((v) => [v.id, v.status]));

const open = cards.filter((c) => !drawn.has(c.id) && !skipped.has(c.id) && !SKIP_BY_POS[c.pos]);
const byPos = cards.filter((c) => !drawn.has(c.id) && !skipped.has(c.id) && SKIP_BY_POS[c.pos]);
const passed = cards.filter((c) => verdicts.get(c.id) === 'passed').length;
const codes = new Map<string, number>();
for (const c of cards) { const code = skipped.get(c.id) ?? (drawn.has(c.id) ? undefined : SKIP_BY_POS[c.pos]); if (code) codes.set(code, (codes.get(code) ?? 0) + 1); }

console.log(`${level}: ${cards.length} cards · ${drawn.size && cards.filter((c) => drawn.has(c.id)).length} drawn (${passed} passed) · ${cards.filter((c) => skipped.has(c.id)).length} skipped in a chunk · ${byPos.length} by part of speech · ${open.length} open`);
console.log(`  skips by code: ${[...codes].sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join(' · ')}`);
if (args.includes('--list')) {
  const fields = new Map<string, typeof open>();
  for (const c of open) fields.set(c.field ?? '—', [...(fields.get(c.field ?? '—') ?? []), c]);
  for (const [f, cs] of [...fields].sort((a, b) => b[1].length - a[1].length)) {
    console.log(`\n## ${f} (${cs.length})`);
    console.log(cs.map((c) => `${c.id.replace(/^voc:[A-C][12]:/, '')}=${c.en}${c.pos === 'noun' ? '' : ` [${c.pos}]`}`).join('; '));
  }
}
