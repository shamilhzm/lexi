// A chunk is one file in `scripts/heft/draw/`: about 24 words of one topic, drawn with
// the kit. It exports the drawings it made and the words it refused, with a reason
// (docs/PICTOGRAMS.md, Part II §H7: a wrong picture is worse than none).
import { readdirSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

export interface Skip { code: string; why: string }
export interface Chunk {
  name: string;
  /** card id → stored markup */
  drawings: Record<string, string>;
  /** card id → why it has no picture */
  skips: Record<string, Skip>;
  /** card id → why the picture looks the way it does, where a review changed it */
  notes: Record<string, string>;
}

export const HERE = dirname(fileURLToPath(import.meta.url));
export const DRAW_DIR = join(HERE, 'draw');

let ids: Set<string> | null = null;
/** Every card id in the corpus, so a misspelt word fails here and not in a log. */
export function cardIds(): Set<string> {
  if (!ids) {
    const vocab = JSON.parse(readFileSync(join(HERE, '../../public/data/vocab.json'), 'utf8'));
    const cards: { id: string }[] = Array.isArray(vocab) ? vocab : Object.values(vocab);
    ids = new Set(cards.map((c) => c.id));
  }
  return ids;
}

export async function loadChunk(name: string): Promise<Chunk> {
  const mod = await import(join(DRAW_DIR, `${name}.ts`));
  const chunk: Chunk = { name, drawings: mod.drawings ?? {}, skips: mod.skips ?? {}, notes: mod.notes ?? {} };
  if (!name.startsWith('_')) {
    const unknown = [...Object.keys(chunk.drawings), ...Object.keys(chunk.skips)].filter((id) => !cardIds().has(id));
    if (unknown.length) throw new Error(`${name}: no such card: ${unknown.join(', ')}`);
  }
  return chunk;
}

/** A chunk's three records and the verbs that fill them, for one level:
 *  `const c = chunkOf('A1'); export const { drawings, skips, notes } = c;` */
export function chunkOf(level: string) {
  const drawings: Record<string, string> = {};
  const skips: Record<string, Skip> = {};
  const notes: Record<string, string> = {};
  const id = (word: string) => `voc:${level}:${word}`;
  return {
    drawings, skips, notes,
    draw: (word: string, inner: string) => { drawings[id(word)] = inner; },
    /** One code and reason for several words. */
    skip: (code: string, why: string, ...words: string[]) => { for (const w of words) skips[id(w)] = { code, why }; },
    note: (word: string, text: string) => { notes[id(word)] = text; },
  };
}

export function chunkNames(): string[] {
  return readdirSync(DRAW_DIR).filter((f) => f.endsWith('.ts')).map((f) => f.replace(/\.ts$/, '')).sort();
}

/** A file-safe name for a card id: `voc:A1:die Küche` → `a1-die-kueche`. */
export function slug(id: string): string {
  return id.replace(/^[a-z]+:/, '').toLowerCase()
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
