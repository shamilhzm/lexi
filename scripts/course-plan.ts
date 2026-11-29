// The plan table in docs/COURSE.md, generated from data/course.ts — so the doc
// cannot drift from the course it describes (LESSONS: never carry a number forward
// from a doc).
//
//   node scripts/course-plan.ts           print the section
//   node scripts/course-plan.ts --write   replace "## The plan" to the end of docs/COURSE.md
import { readFileSync, writeFileSync } from 'node:fs';
import { readFileSync as read } from 'node:fs';
import { COURSE, unitsFor, unitCards, lessonsOf } from '../src/data/course.ts';
import { STORY_BY_UNIT } from '../src/data/stories/index.ts';
import { registerWords } from '../src/data/index.ts';
import { primeFreq, ranksOrThrow } from '../src/lib/freq.ts';
import type { Word } from '../src/types.ts';
import { FILM_BY_ID } from '../src/films/films.ts';
import { ALL_LEVELS } from '../src/types.ts';

const corpus: Word[] = JSON.parse(read('public/data/vocab.json', 'utf8'));
registerWords(corpus.filter((w) => w.kind !== 'grammar'));
primeFreq(ranksOrThrow(JSON.parse(read('public/data/freq.json', 'utf8')), corpus));

const STRAND: Record<string, string> = { kern: 'Kern', beruf: 'Beruf', hochschule: 'Hochschule' };
const cell = (s: string) => s.replace(/\|/g, '\\|');

const date = new Date().toISOString().slice(0, 10);
const films = COURSE.filter((u) => u.film && FILM_BY_ID.has(u.film)).length;
const without = COURSE.length - films;

const out: string[] = ['## The plan', ''];
out.push(`Generated from \`data/course.ts\` by \`node scripts/course-plan.ts --write\` on ${date}.`
  + (without ? ` Units without a film are listed in [BACKLOG.md](BACKLOG.md).` : ' Every unit has a film.'));
for (const level of ALL_LEVELS) {
  const us = unitsFor(level);
  const n = us.reduce((k, u) => k + unitCards(u).length, 0);
  const ls = us.reduce((k, u) => k + lessonsOf(u).length, 0);
  out.push('', `### ${level}`, '', `${us.length} units, ${ls} lessons, ${n} cards taught (named cards a unit repeats are counted again).`, '',
    '| # | Unit | The situation | The idea | Film | Chapter | Lessons | Cards |', '|---|---|---|---|---|---|---|---|');
  us.forEach((u, i) => {
    const tag = u.bridge ? ' · *Brücke*' : u.strand ? ` · *${STRAND[u.strand]}*` : '';
    const film = u.film ? FILM_BY_ID.get(u.film) : undefined;
    const story = STORY_BY_UNIT.get(u.id);
    out.push(`| ${i + 1} | **${cell(u.title)}**${tag} | ${cell(u.en)} | ${cell(u.focus)} | ${film ? `*${cell(film.title)}*` : '—'} | ${story ? `*${cell(story.title)}*` : '—'} | ${lessonsOf(u).length} | ${unitCards(u).length} |`);
  });
}
const stories = COURSE.filter((u) => STORY_BY_UNIT.has(u.id)).length;
const lessons = COURSE.reduce((k, u) => k + lessonsOf(u).length, 0);
out.push('', `*${COURSE.length} units, ${lessons} lessons, ${films} films, ${stories} chapters, as of this page.*`, '');
const section = out.join('\n');

if (process.argv.includes('--write')) {
  const path = 'docs/COURSE.md';
  const doc = readFileSync(path, 'utf8');
  const at = doc.indexOf('## The plan');
  if (at < 0) { console.error(`${path}: no "## The plan" heading`); process.exit(1); }
  writeFileSync(path, doc.slice(0, at) + section);
  console.log(`✓ wrote the plan to ${path} (${COURSE.length} units, ${films} films)`);
} else {
  process.stdout.write(section);
}
