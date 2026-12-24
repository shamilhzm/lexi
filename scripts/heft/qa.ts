// The blind-recognition gate (docs/PICTOGRAMS.md, Part II): the testers' replies,
// scored against answers fixed before the test, joined to the drawing each one saw.
//
//   node scripts/heft/qa.ts [chunk ...]          default: every chunk
//
// Reads, in scripts/heft/qa/:
//   <chunk>.accept.json    the answers that count, fixed from en and syn before testing
//   <chunk>.answers.json   the testers' replies, verbatim, by round, and which drawing
//                          (by hash) each reply was about
//   pairs.json             the confusable pairs, which must be told apart side by side
// Writes, beside them:
//   <chunk>.qa.json        per word: its status, the drawing it passed with, every try
//   <chunk>.qa.md          the same for a person, with the gender-colour table
//
// A word passes when the drawing as it is now (by its hash) was named in a single blind
// test, and every confusable pair it belongs to was told apart with both drawings as
// they are now. A failed drawing is redrawn at most twice; a third failure is a skip.
// The build ships through `assess`, so a drawing changed after its test does not ship
// until it has been tested again.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chunkNames, loadChunk } from './chunks.ts';
import { cardGenders, dominant, genderRows, genderTable } from './gender.ts';

const QA = join(dirname(fileURLToPath(import.meta.url)), 'qa');
const MAX_DRAWINGS = 3; // the first drawing and two redraws

/** The name a drawing is tested under: the first 10 hex digits of its markup's SHA-256. */
export const shaOf = (inner: string) => createHash('sha256').update(inner).digest('hex').slice(0, 10);

interface Reply { en: string; alt?: string[]; de: string }
interface PairReply { A: string; B: string; confidence?: string; why?: string }
type Round =
  | { round: number; date: string; kind: 'single'; tester: string; replies: Record<string, Reply> }
  | { round: number; date: string; kind: 'pair'; tester: string; tests: Record<string, { A: string; B: string; reply: PairReply }> };
interface Answers { key: Record<string, string>; rounds: Round[] }
/** The answers fixed before a test: `en` and `de` name the word, and `not` lists terms
 *  that would pass on an ending but name something else (an agent noun: *traveler* for
 *  reisen), which count as rivals. */
type Accept = Record<string, { en: string[]; de: string[]; not?: string[] }>;

export interface Try { sha: string; round: number; date: string; en: string; alt: string[]; de: string; pass: boolean; article: string | null }
export interface PairTry { with: string; round: number; sha: string; withSha: string; pass: boolean; confidence: string; why: string }
export interface Verdict {
  id: string;
  chunk: string;
  status: 'passed' | 'failed' | 'untested' | 'skipped';
  /** What to do next, when it has not passed. */
  todo?: string;
  sha?: string;
  bytes?: number;
  pencil?: string | null;
  share?: number;
  tries: Try[];
  pairs: PairTry[];
  note?: string;
  skip?: { code: string; why: string };
}

const norm = (s: string) => s.normalize('NFC').toLowerCase().replace(/[^\p{L}\s'-]+/gu, ' ').replace(/\s+/g, ' ').trim();
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Where an answer names one of the terms, as [start, end) in the normalised answer:
 *  whole words, with any common ending (cups, sleeping, nasse), so "armchair" never
 *  names a chair. */
/** Where each term occurs in the answer: [start, end, letters of the term itself]. A term
 *  may take an ending (any inflection), so the third number says how much was spelled out. */
export function spansOf(answer: string, terms: string[]): [number, number, number][] {
  const a = norm(answer);
  const out: [number, number, number][] = [];
  for (const t of terms) {
    const w = norm(t);
    if (!w) continue;
    const re = new RegExp(`(?<!\\p{L})${esc(w)}${esc(w.slice(-1))}?(?:s|es|ed|d|ing|e|en|er|em|n)?(?!\\p{L})`, 'gu');
    for (const m of a.matchAll(re)) out.push([m.index, m.index + m[0].length, w.length]);
  }
  return out;
}

/** Does an answer name one of the terms? Not where a rival term covers the same words
 *  and is longer ("bread roll" names a roll, not bread) or spelled out in full where the
 *  term needed an ending ("frühstücken" is the verb, not Frühstück + -en). LESSONS,
 *  2026-12-16. */
export function namesAny(answer: string, terms: string[], rivals: string[] = []): boolean {
  const own = spansOf(answer, terms);
  if (!own.length || !rivals.length) return own.length > 0;
  const other = spansOf(answer, rivals);
  return own.some(([s, e, w]) => !other.some(([s2, e2, w2]) => s2 <= s && e2 >= e && (e2 - s2 > e - s || w2 > w)));
}

let corpus: { id: string; terms: string[] }[] | null = null;
/** The English terms that name some other card and contain one of these: the longer
 *  answers that would mean a different word (bread roll for das Brot). */
function rivalsOf(id: string, terms: string[]): string[] {
  if (!corpus) {
    const vocab = JSON.parse(readFileSync(join(QA, '../../../public/data/vocab.json'), 'utf8'));
    const cards: { id: string; en?: string }[] = Array.isArray(vocab) ? vocab : Object.values(vocab);
    corpus = cards.map((c) => ({
      id: c.id,
      terms: String(c.en ?? '').split(/[,;/]/).map((t) => t.replace(/\([^)]*\)/g, '').replace(/^\s*to\s+/i, '').trim()).filter((t) => t.length > 2),
    }));
  }
  const own = new Set(terms.map(norm).filter(Boolean));
  const out = new Set<string>();
  for (const c of corpus) {
    if (c.id === id) continue;
    for (const t of c.terms) {
      const n = norm(t);
      if (!own.has(n) && [...own].some((k) => n.includes(k))) out.add(t);
    }
  }
  return [...out];
}

/** Does a single tester's reply name the word? Its English names an accepted term that
 *  no rival covers (another card's longer term, or one the entry lists as `not`), or its
 *  German names an accepted German term. */
export function namesWord(rep: { en: string; de: string }, acc: Accept[string] | undefined, rivals: string[] = []): boolean {
  return !!acc && (namesAny(rep.en, acc.en, [...rivals, ...(acc.not ?? [])]) || namesAny(rep.de, acc.de));
}

const termsOf = (a: Accept, id: string) => (a[id] ? [...a[id].en, ...a[id].de] : []);

/** A pair is told apart when each answer names its own word and not the other, and the
 *  tester did not guess: a right guess is luck, not a difference a learner can see. A term
 *  both words share (der Schrank is also a wardrobe) cannot tell them apart, so it is left
 *  out on both sides. */
export function toldApart(r: PairReply, a: string, b: string, accept: Accept): boolean {
  if (/guess/i.test(r.confidence ?? '')) return false;
  const both = (t: string[], u: string[]) => t.filter((x) => !u.some((y) => y.toLowerCase() === x.toLowerCase()));
  // The German in the brackets is the word the tester chose; its English may only echo
  // the gloss it was given, and a gloss can hold the partner's answer (LESSONS, 2026-12-21).
  const da = both(accept[a]?.de ?? [], accept[b]?.de ?? []); const db = both(accept[b]?.de ?? [], accept[a]?.de ?? []);
  const chose = (answer: string): 'a' | 'b' | null => {
    const g = /\(([^()]*)\)\s*$/.exec(answer ?? '')?.[1] ?? '';
    // The card's own headword decides before any list: der Karton and die Schachtel each
    // accept the other as a name, and the shared terms are left out below.
    const own = g.trim().toLowerCase();
    if (own === label(a).toLowerCase()) return 'a';
    if (own === label(b).toLowerCase()) return 'b';
    const na = namesAny(g, da, db); const nb = namesAny(g, db, da);
    return na === nb ? null : na ? 'a' : 'b';
  };
  const ca = chose(r.A); const cb = chose(r.B);
  if (ca && cb) return ca === 'a' && cb === 'b';
  const ta = both(termsOf(accept, a), termsOf(accept, b)); const tb = both(termsOf(accept, b), termsOf(accept, a));
  return namesAny(r.A, ta, tb) && !namesAny(r.A, tb, ta) && namesAny(r.B, tb, ta) && !namesAny(r.B, ta, tb);
}

const readJson = <T>(file: string): T | null => (existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) as T : null);
export const label = (id: string) => id.replace(/^[a-z]+:[A-C][12]:/, '');

/** Every drawn or skipped word's verdict, in the named chunks (default: all). Pairs and
 *  tests are read across all chunks, so a pair split between two chunks is still checked. */
export async function assess(only?: string[]): Promise<Verdict[]> {
  const names = chunkNames().filter((n) => !n.startsWith('_'));
  const chunks = await Promise.all(names.map(loadChunk));
  const accept: Accept = {};
  const answers: Answers = { key: {}, rounds: [] };
  for (const n of names) {
    const a = readJson<Record<string, unknown>>(join(QA, `${n}.accept.json`));
    for (const [id, v] of Object.entries(a ?? {})) if (!id.startsWith('_')) accept[id] = v as Accept[string];
    const r = readJson<Answers>(join(QA, `${n}.answers.json`));
    if (r) { Object.assign(answers.key, r.key); answers.rounds.push(...r.rounds); }
  }
  const pairs = readJson<{ pairs: [string, string][] }>(join(QA, 'pairs.json'))?.pairs ?? [];
  const current = new Map<string, string>();
  for (const c of chunks) for (const [id, inner] of Object.entries(c.drawings)) current.set(id, shaOf(inner));

  const out: Verdict[] = [];
  for (const c of chunks) {
    if (only && !only.includes(c.name)) continue;
    for (const [id, skip] of Object.entries(c.skips)) out.push({ id, chunk: c.name, status: 'skipped', skip, tries: [], pairs: [], note: c.notes[id] });
    for (const [id, inner] of Object.entries(c.drawings)) {
      const sha = current.get(id)!;
      const acc = accept[id];
      const tries: Try[] = [];
      const pairTries: PairTry[] = [];
      for (const r of answers.rounds) {
        if (r.kind === 'single') {
          for (const [h, rep] of Object.entries(r.replies)) {
            if (answers.key[h] !== id) continue;
            tries.push({
              sha: h, round: r.round, date: r.date, en: rep.en, alt: rep.alt ?? [], de: rep.de,
              pass: namesWord(rep, acc, acc ? rivalsOf(id, acc.en) : []),
              article: /^(der|die|das)\s/i.exec(rep.de.trim())?.[1].toLowerCase() ?? null,
            });
          }
        } else {
          for (const t of Object.values(r.tests)) {
            const a = answers.key[t.A]; const b = answers.key[t.B];
            if (a !== id && b !== id) continue;
            const mine = a === id;
            pairTries.push({
              with: mine ? b : a, round: r.round, sha: mine ? t.A : t.B, withSha: mine ? t.B : t.A,
              pass: toldApart(t.reply, a, b, accept), confidence: t.reply.confidence ?? '', why: t.reply.why ?? '',
            });
          }
        }
      }
      const dom = dominant(inner);
      const v: Verdict = {
        id, chunk: c.name, status: 'untested', sha, bytes: Buffer.byteLength(inner),
        pencil: dom.pencil, share: Math.round(dom.share * 100) / 100, tries, pairs: pairTries, note: c.notes[id],
      };
      const drawings = new Set(tries.map((t) => t.sha));
      const now = tries.filter((t) => t.sha === sha);
      const partners = pairs.filter((p) => p.includes(id)).map((p) => (p[0] === id ? p[1] : p[0])).filter((o) => current.has(o));
      const pairNow = (o: string) => pairTries.filter((t) => t.with === o && t.sha === sha && t.withSha === current.get(o));
      if (!acc) { v.todo = 'fix its accepted answers, then test it blind'; }
      else if (!now.length) { v.todo = drawings.size ? 'redrawn since its test: test it again' : 'test it blind'; }
      else if (!now.some((t) => t.pass)) {
        v.status = 'failed';
        v.todo = drawings.size >= MAX_DRAWINGS ? `${MAX_DRAWINGS} drawings failed: skip it` : 'redraw it';
      } else {
        const apart = partners.filter((o) => pairNow(o).some((t) => t.pass));
        const confused = partners.filter((o) => pairNow(o).length && !pairNow(o).some((t) => t.pass));
        const pending = partners.filter((o) => !pairNow(o).length);
        if (confused.length) { v.status = 'failed'; v.todo = `confused with ${confused.map(label).join(', ')}: redraw one of them`; }
        else if (pending.length) { v.todo = `test it beside ${pending.map(label).join(', ')}`; }
        else { v.status = 'passed'; void apart; }
      }
      out.push(v);
    }
  }
  return out;
}

// ---------------------------------------------------------------------------------
// The log a person reads.

function markdown(chunk: string, vs: Verdict[], genderLines: string[]): string {
  const gender = cardGenders();
  const drawn = vs.filter((v) => v.status !== 'skipped');
  const count = (s: Verdict['status']) => vs.filter((v) => v.status === s).length;
  const redrawn = drawn.filter((v) => new Set(v.tries.map((t) => t.sha)).size > 1);
  const cell = (s: string) => s.replace(/\|/g, '\\|');
  const lines = [
    `# Heftskizze QA: ${chunk}`,
    '',
    `<!-- Written by scripts/heft/qa.ts from ${chunk}.answers.json and ${chunk}.accept.json. Do not edit by hand. -->`,
    '',
    `${drawn.length} drawn · **${count('passed')} passed** · ${count('failed')} failed · ${count('untested')} untested · ${count('skipped')} skipped` +
      (redrawn.some((v) => v.status === 'passed') ? ` · ${redrawn.filter((v) => v.status === 'passed').length} of them on a later drawing` : ''),
    '',
    'Each picture was shown blind: a fresh tester saw only a hash-named 480 px PNG on white and named it',
    `in English and in German. It passes when the first English answer or the German one names the card,`,
    `against answers fixed before the first round (${chunk}.accept.json). The alternatives never count, and the`,
    'article is recorded but not scored. Confusable pairs (pairs.json) were then shown side by side, with both',
    'words given, and pass only if told apart with the drawings that ship.',
    '',
    '| | Word | Named as (English · German) | Article | Drawings | Pair | Pencil | Bytes |',
    '|---|---|---|---|---|---|---|---|',
  ];
  for (const v of drawn) {
    const last = v.tries.filter((t) => t.sha === v.sha).at(-1);
    const g = gender.get(v.id) ?? '';
    const art = !['der', 'die', 'das'].includes(g) ? '–' : !last?.article ? '(none)' : last.article === g ? '✓' : `✗ ${last.article}`;
    const pair = v.pairs.filter((p) => p.sha === v.sha).map((p) => `${label(p.with)} ${p.pass ? '✓' : '✗'} ${p.confidence}`.trim()).join('; ') || '–';
    const mark = v.status === 'passed' ? '✓' : v.status === 'failed' ? '✗' : '…';
    lines.push(`| ${mark} | ${label(v.id)} | ${last ? cell(`${last.en} · ${last.de}`) : '–'} | ${art} | ${new Set(v.tries.map((t) => t.sha)).size || '–'} | ${cell(pair)} | ${v.pencil ?? '–'} ${Math.round((v.share ?? 0) * 100)}% | ${v.bytes} |`);
  }
  const open = vs.filter((v) => v.status === 'failed' || v.status === 'untested');
  if (open.length) {
    lines.push('', '## Open', '');
    for (const v of open) lines.push(`- **${label(v.id)}** (${v.status}): ${v.todo}.`);
  }
  if (redrawn.length) {
    lines.push('', '## Redrawn after a blind failure', '');
    for (const v of redrawn) {
      const steps = v.tries.map((t) => `round ${t.round}, drawing ${t.sha}: “${t.en}” · ${t.de} ${t.pass ? '✓' : '✗'}`).join(' → ');
      lines.push(`- **${label(v.id)}**: ${steps}.${v.note ? ` ${v.note}` : ''}`);
    }
  }
  const reviewed = drawn.filter((v) => v.note && !redrawn.includes(v));
  if (reviewed.length) {
    lines.push('', '## Changed at the taste test, before the blind test', '');
    for (const v of reviewed) lines.push(`- **${label(v.id)}**: ${v.note}`);
  }
  lines.push('', '## Skipped', '');
  const skipped = vs.filter((v) => v.status === 'skipped');
  if (!skipped.length) lines.push('None in this chunk.');
  for (const v of skipped) lines.push(`- **${label(v.id)}** (${v.skip!.code}): ${v.skip!.why}`);
  lines.push('', '## Gender colour', '', 'No pencil may predict the article (scripts/heft/gender.ts).', '', '```', ...genderLines, '```', '');
  return lines.join('\n');
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const names = process.argv.slice(2).length ? process.argv.slice(2) : chunkNames().filter((n) => !n.startsWith('_'));
  const all = await assess(names);
  const gender = cardGenders();
  for (const name of names) {
    const vs = all.filter((v) => v.chunk === name);
    const chunk = await loadChunk(name);
    const table = genderTable(genderRows(chunk.drawings, gender), `chunk ${name}`);
    writeFileSync(join(QA, `${name}.qa.json`), JSON.stringify({ chunk: name, words: Object.fromEntries(vs.map(({ id, chunk: _c, ...rest }) => [id, rest])) }, null, 1) + '\n');
    writeFileSync(join(QA, `${name}.qa.md`), markdown(name, vs, table.lines));
    const c = (s: Verdict['status']) => vs.filter((v) => v.status === s).length;
    console.log(`${name}: ${c('passed')} passed · ${c('failed')} failed · ${c('untested')} untested · ${c('skipped')} skipped`);
    for (const v of vs.filter((x) => x.status === 'failed' || x.status === 'untested')) console.log(`  ${label(v.id)}: ${v.todo}`);
  }
}
