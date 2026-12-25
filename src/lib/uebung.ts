// The practice sheet: one unit's grammar idea, tried out (2026-12-25).
//
// Pure. The sheets are authored text (`data/uebungen/`), one line an item:
//
//   == a1-hallo                                  a sheet, by its unit
//   # The rule in a sentence.                    shown when asked for, and at the end
//   w Das ist ___ Tisch. | *ein / eine | why     choose; `*` marks the right one
//   e What is a _Chef_? | a cook / *a boss | why   choose, with English choices
//   t Ich ___ (haben) Zeit. | habe / hab | why   write; every form listed is right
//   o I get up. | ich / stehe / auf. || … | why  put in order; `||` starts another order
//
// `_so_` marks German inside an English line. A chosen or ordered answer is right or
// not; a written one also forgives what the phone's keyboard does (*moechte*, a small
// letter) and shows the spelling. Nothing here writes a schedule: a sheet is a unit's
// practice and never a review of a card (VISION, *Practice sheets*).

interface Base { why: string }
export type Item =
  | Base & { kind: 'wahl'; prompt: string; options: string[]; answer: number; en?: true }
  | Base & { kind: 'schreib'; prompt: string; answers: string[] }
  | Base & { kind: 'ordne'; prompt: string; orders: string[][]; end: string };

export interface Sheet { unit: string; rule: string; items: Item[] }

const END = /[.?!]$/;

function item(line: string): Item {
  const [head, key, why, ...rest] = line.slice(2).split(' | ').map((s) => s.trim());
  if (!head || !key || !why || rest.length) throw new Error(`uebung: ${line}`);
  if (line[0] === 'w' || line[0] === 'e') {
    const options = key.split(' / ').map((s) => s.trim());
    const answer = options.findIndex((s) => s.startsWith('*'));
    return { kind: 'wahl', prompt: head, options: options.map((s) => s.replace(/^\*/, '')), answer, why, ...(line[0] === 'e' ? { en: true as const } : {}) };
  }
  if (line[0] === 't') return { kind: 'schreib', prompt: head, answers: key.split(' / ').map((s) => s.trim()), why };
  if (line[0] !== 'o') throw new Error(`uebung: ${line}`);
  const end = END.exec(key.split(' || ')[0].trim())?.[0] ?? '';
  const orders = key.split(' || ').map((o) => o.trim().replace(END, '').split(' / ').map((s) => s.trim()));
  return { kind: 'ordne', prompt: head, orders, end, why };
}

export function parseSheets(text: string): Sheet[] {
  const out: Sheet[] = [];
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith('== ')) out.push({ unit: line.slice(3), rule: '', items: [] });
    else if (line.startsWith('# ')) out[out.length - 1].rule = line.slice(2);
    else out[out.length - 1].items.push(item(line));
  }
  return out;
}

const flat = (s: string) => s.trim().toLowerCase().replace(/[.,!?;:„“”"'’]/g, '').replace(/\s+/g, ' ');
const digraph = (s: string) => flat(s).replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');

/** Whether a written answer is right, and whether its spelling is worth a word. */
export function checkTyped(it: Extract<Item, { kind: 'schreib' }>, typed: string): { ok: boolean; spelling?: string } {
  if (!typed.trim()) return { ok: false };
  const hit = it.answers.find((a) => flat(a) === flat(typed)) ?? it.answers.find((a) => digraph(a) === digraph(typed));
  if (!hit) return { ok: false };
  return hit === typed.trim() ? { ok: true } : { ok: true, spelling: hit };
}

/** The order a learner's pieces make, with its commas, if it is one of the right ones. */
export function matchOrder(it: Extract<Item, { kind: 'ordne' }>, chips: string[]): string[] | undefined {
  const said = flat(chips.join(' '));
  return it.orders.find((o) => flat(o.join(' ')) === said);
}

const upper = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
/** An order as the sentence it makes. */
export const sentence = (chips: string[], end: string) => (chips.length ? upper(chips.join(' ')) + end : '');

/** The item as it reads when it is right. */
export function solved(it: Item): string {
  if (it.kind === 'ordne') return sentence(it.orders[0], it.end);
  const key = it.kind === 'wahl' ? it.options[it.answer] : it.answers[0];
  return it.prompt.includes('___') ? it.prompt.replace('___', key) : key;
}

/** Choices that have an order of their own keep it, and so do two-way ones. */
const FIXED = /^(der|die|das|den|dem|des|denen|ein|eine|einen|einem|einer|kein|keine|keinen|mein|meine|meinen|meiner|wo|wohin|woher|du|ihr|sie|ja|doch|nein)$/i;

/** A small seeded shuffle, so a sheet doesn't jump about while it is being done. */
export function shuffled<T>(xs: readonly T[], seed: number): T[] {
  const out = [...xs];
  let s = seed >>> 0;
  // mulberry32: a hand-rolled multiply left the right answer in one place in 15 of 16
  // items, which `uebungen.test.ts` caught.
  const rnd = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** The order options are shown in, as indexes into `options`. */
export function optionOrder(it: Extract<Item, { kind: 'wahl' }>, seed: number): number[] {
  const ix = it.options.map((_, i) => i);
  return it.options.every((o) => FIXED.test(o)) ? ix : shuffled(ix, seed);
}

/** The pieces to put in order, never already in it. */
export function chipsOf(it: Extract<Item, { kind: 'ordne' }>, seed: number): string[] {
  const right = it.orders[0].map((c) => c.replace(/,$/, ''));
  for (let k = 0; k < 8; k++) {
    const s = shuffled(right, seed + k * 101);
    if (!matchOrder(it, s)) return s;
  }
  return [...right].reverse();
}

/** Text with `_German_` in it, in pieces. */
export function marked(s: string): { de: boolean; text: string }[] {
  return s.split(/_([^_]+)_/g).map((text, i) => ({ de: i % 2 === 1, text })).filter((p) => p.text);
}
