// Every chapter of the serial, measured: coverage at its level and in course order,
// the words above its level, the words the corpus lacks, and anything the test
// would fail on. The writer's instrument; `stories.test.ts` asserts the same report.
//
//   node scripts/probe/stories.ts            all chapters
//   node scripts/probe/stories.ts a1-hallo   one
import { readFileSync } from 'node:fs';
import { registerWords } from '../../src/data/index.ts';
import { primeFreq, ranksOrThrow } from '../../src/lib/freq.ts';
import { setInflections } from '../../src/lib/inflections.ts';
import { STORIES } from '../../src/data/stories/index.ts';
import { checkStory } from '../../src/data/stories/check.ts';
import type { Word } from '../../src/types.ts';

const corpus: Word[] = JSON.parse(readFileSync('public/data/vocab.json', 'utf8'));
registerWords(corpus.filter((w) => w.kind !== 'grammar'));
primeFreq(ranksOrThrow(JSON.parse(readFileSync('public/data/freq.json', 'utf8')), corpus));
setInflections(JSON.parse(readFileSync('public/data/inflections.json', 'utf8')));

const only = process.argv.slice(2);
const pc = (x: number) => `${Math.round(x * 100)}%`;
for (const s of STORIES) {
  if (only.length && !only.includes(s.unit)) continue;
  const r = checkStory(s);
  console.log(`\n${s.unit} · ${s.title} · ${r.words} words · ${r.counted} counted · level ${pc(r.level)} · taught ${pc(r.taught)}`);
  if (r.above.length) console.log(`  above: ${r.above.join(', ')}`);
  if (r.absent.length) console.log(`  absent: ${r.absent.join(', ')}`);
  if (r.compound.length) console.log(`  compound: ${r.compound.join(', ')}`);
  for (const k of ['teachesMissing', 'teachesWrongLevel', 'namesMissing', 'taskUnknown'] as const) {
    if (r[k].length) console.log(`  !! ${k}: ${r[k].join(', ')}`);
  }
}
