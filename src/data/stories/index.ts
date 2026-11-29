// The serial, one chapter a unit. See `types.ts` for why it exists and what holds it.
import type { Story } from './types.ts';
import { A1 } from './a1.ts';
import { A2 } from './a2.ts';
import { B1 } from './b1.ts';
import { B2 } from './b2.ts';
import { C1 } from './c1.ts';
import { C2 } from './c2.ts';

export const STORIES: Story[] = [...A1, ...A2, ...B1, ...B2, ...C1, ...C2];

export const STORY_BY_UNIT = new Map(STORIES.map((s) => [s.unit, s]));
