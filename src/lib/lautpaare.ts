// A round of the ear trainer: which words are asked, and in what order.
//
// It imports no store. A round is practice for the ear and says nothing about whether a
// word is known, so there is nothing here that could write a schedule.
import type { Laut } from '../data/lautpaare.ts';

export interface Frage {
  pair: readonly [string, string];
  /** Which of the two is said. */
  said: 0 | 1;
}
export const ROUND = 8;

function shuffle<T>(xs: readonly T[], rand: () => number): T[] {
  const out = [...xs];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Every pair once, then round again. The side is drawn afresh each time: neither "always
 *  the long one" nor "the other one from before" scores better than a guess. A pair never
 *  follows itself. */
export function round(laut: Laut, rand: () => number = Math.random): Frage[] {
  const ask = (pair: Frage['pair']): Frage => ({ pair, said: rand() < 0.5 ? 0 : 1 });
  const first = shuffle(laut.pairs, rand);
  const second = shuffle(laut.pairs, rand);
  if (second[0] === first[first.length - 1]) second.push(second.shift()!);
  return [...first, ...second].slice(0, ROUND).map(ask);
}
