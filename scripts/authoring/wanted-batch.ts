// The words a learner noted, as a batch for `authoring:new` to be filled in.
//
//   node scripts/authoring/wanted-batch.ts <lexi-wanted.json> [--out <batch.json>]
//
// `exportWanted()` (`src/store.ts`) writes what a learner asked for: the word, how
// often, and the sentence it was met in. This fills only what that file carries
// (the word, and the article where one was noted). The gloss, level, field, part of
// speech and examples are the author's, and are left blank: the gate refuses a
// blank gloss, field, part of speech or example list. A blank *level* it does not
// check, so `corpus:validate` is what refuses that one.
//
// **The noted sentence is a note, never an example.** It may be a publisher's text.
// It travels in `met`, which the gate ignores; using it, or any of it, is the
// author's decision, and so is committing a file that holds it.
//
// A word that is a card already is left out, read as the app reads it: the matcher
// over the corpus and its attested forms, and the umlauts a US keyboard drops.
import '../corpus/shim.ts';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { buildMatcher } from '../../src/lib/matcher.ts';
import { respellings } from '../../src/lib/coverage.ts';
import { lookupLemma } from '../corpus/lib.ts';
import type { Word } from '../../src/types.ts';
import type { WantedWord } from '../../src/store.ts';

export interface Draft {
  term: string;
  en: '';
  pos: '' | 'noun';
  level: '';
  field: '';
  gender?: 'der' | 'die' | 'das';
  ex: [];
  asked: number;
  met?: { sentence: string; source: string };
}

export interface Skipped { term: string; why: string }

const ARTICLE = /^(der|die|das)\s+(?=\S+$)/i;

export function readWanted(json: string): WantedWord[] {
  const file = JSON.parse(json) as { app?: unknown; v?: unknown; words?: unknown };
  if (file.app !== 'lexi-wanted' || file.v !== 1 || !Array.isArray(file.words)) {
    throw new Error('not a lexi-wanted v1 file (the export on Profile → noted words)');
  }
  return (file.words as WantedWord[]).filter((w) => w && typeof w.term === 'string' && w.term.trim());
}

export function wantedBatch(rows: WantedWord[], corpus: Word[], attested: Record<string, string[]>) {
  const cards = corpus.filter((w) => w.kind === 'word');
  const matcher = buildMatcher(cards, attested);
  const heads = new Map(cards.map((w) => [lookupLemma(w.term).toLowerCase(), w]));

  /** The card the app would answer this word with, or null. */
  const cardFor = (word: string, article: string | null): Word | null => {
    const fits = (w: Word | null | undefined): Word | null => (w && (!article || w.pos === 'noun') ? w : null);
    const exact = heads.get(word.toLowerCase());
    if (/\s/.test(word)) return fits(exact);
    const read = (s: string) => {
      const seg = matcher.annotate(s).find((x) => x.isWord);
      return seg && !seg.viaCompound && seg.text === s ? seg.word : null;
    };
    const direct = fits(exact) ?? fits(read(word));
    if (direct) return direct;
    const reached = new Set(respellings(word).map((v) => fits(read(v))).filter((w): w is Word => !!w));
    return reached.size === 1 ? [...reached][0] : null;
  };

  const skipped: Skipped[] = [];
  const merged: { bare: string; article: string | null; asked: number; met?: Draft['met'] }[] = [];
  for (const r of rows) {
    const term = r.term.normalize('NFC').trim().replace(/\s+/g, ' ');
    const article = ARTICLE.exec(term)?.[1].toLowerCase() ?? null;
    const bare = term.replace(ARTICLE, '');
    const asked = Number.isFinite(r.n) ? r.n : 1;
    const met = r.ex ? { sentence: r.ex, source: r.src ?? '' } : undefined;
    const card = cardFor(bare, article);
    if (card) { skipped.push({ term, why: `already a card: ${card.term} (${card.level})` }); continue; }
    // *der Band* and *das Band* are two words; a bare *Band* joins whichever came first.
    const twin = merged.find((m) => m.bare.toLowerCase() === bare.toLowerCase()
      && (!m.article || !article || m.article === article));
    if (twin) {
      twin.asked += asked;
      twin.article ??= article;
      twin.met ??= met;
      skipped.push({ term, why: 'duplicate of another row, counted with it' });
      continue;
    }
    merged.push({ bare, article, asked, met });
  }

  const drafts: Draft[] = merged.map((m) => ({
    term: m.article ? `${m.article} ${m.bare}` : m.bare,
    en: '',
    pos: m.article ? 'noun' : '',
    level: '',
    field: '',
    ...(m.article ? { gender: m.article as Draft['gender'] } : {}),
    ex: [],
    asked: m.asked,
    ...(m.met ? { met: m.met } : {}),
  }));
  return { drafts, skipped };
}

const ROOT = fileURLToPath(new URL('../..', import.meta.url));

export function main(argv: string[], log: (line: string) => void = console.log): string | null {
  const args = [...argv];
  const at = args.indexOf('--out');
  const out = at >= 0 ? args.splice(at, 2)[1] : undefined;
  const [input] = args;
  if (!input || args.length > 1 || (at >= 0 && !out)) {
    throw new Error('usage: node scripts/authoring/wanted-batch.ts <lexi-wanted.json> [--out <batch.json>]');
  }
  const rows = readWanted(readFileSync(input, 'utf8'));
  const data = (name: string) => JSON.parse(readFileSync(join(ROOT, 'public', 'data', name), 'utf8'));
  const { drafts, skipped } = wantedBatch(rows, data('vocab.json'), data('inflections.json'));

  log(`${rows.length} noted · ${drafts.length} to author · ${skipped.length} left out`);
  for (const s of skipped) log(`  ${s.term.padEnd(24)} ${s.why}`);
  if (!drafts.length) { log('nothing to write'); return null; }

  const path = resolve(out ?? join(ROOT, 'scripts', 'authoring', 'batches', `wanted-${new Date().toISOString().slice(0, 10)}.json`));
  mkdirSync(dirname(path), { recursive: true });
  // `wx`: a batch an author has started filling must not be written over.
  try { writeFileSync(path, `${JSON.stringify(drafts, null, 1)}\n`, { flag: 'wx' }); }
  catch (e) {
    if ((e as NodeJS.ErrnoException).code === 'EEXIST') throw new Error(`${path} exists; not overwriting it (name another with --out)`);
    throw e;
  }
  log(`wrote ${path}`);
  for (const d of drafts) log(`  ${d.term.padEnd(24)} asked ${d.asked}×`);
  log('Fill en, pos, level, field and two examples, then: npm run authoring:new -- <batch> --report');
  if (drafts.some((d) => d.met)) log('`met` holds the learner’s sentence, possibly copyrighted text: remove it before committing.');
  return path;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  try { main(process.argv.slice(2)); }
  catch (e) { console.error(`✗ ${(e as Error).message}`); process.exit(1); }
}
