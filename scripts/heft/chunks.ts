// A chunk is one file in `scripts/heft/draw/`: about 24 words of one topic, drawn with
// the kit. It exports the drawings it made and the words it refused, with a reason
// (docs/PICTOGRAMS.md, Part II §H7: a wrong picture is worse than none).
import { readdirSync } from 'node:fs';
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

const HERE = dirname(fileURLToPath(import.meta.url));
export const DRAW_DIR = join(HERE, 'draw');

export async function loadChunk(name: string): Promise<Chunk> {
  const mod = await import(join(DRAW_DIR, `${name}.ts`));
  return { name, drawings: mod.drawings ?? {}, skips: mod.skips ?? {}, notes: mod.notes ?? {} };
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
