// Fetch the shelf's source files, once each, into scripts/library/data/ (git-ignored).
//
//   node scripts/library/fetch.ts
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { BOOKS } from './books.ts';

const DIR = 'scripts/library/data';
mkdirSync(DIR, { recursive: true });
for (const b of BOOKS) {
  const file = `${DIR}/${b.pg}.txt`;
  if (existsSync(file)) continue;
  const r = await fetch(`https://www.gutenberg.org/cache/epub/${b.pg}/pg${b.pg}.txt`);
  const text = await r.text();
  if (!r.ok || !text.includes('*** START OF')) { console.error(`${b.id}: ${r.status}, not a text file`); process.exitCode = 1; continue; }
  writeFileSync(file, text);
  console.log(`${b.id}: ${text.length} characters`);
  await new Promise((s) => setTimeout(s, 1000));
}
