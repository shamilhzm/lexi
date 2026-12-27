// Gans — Lexi's goose, drawn as SVG from one set of shapes (design/mascot/README.md).
//
//   node scripts/pages/gans.ts --write      (redraw design/mascot/*.svg)
//
// **Why a goose.** German calls quotation marks *Gänsefüßchen*, "little goose feet":
// every line of dialogue in German is written between her footprints. And *goose* and
// *Gans* are one word: English lost the n before s, as it did in *tooth · Zahn* and
// *five · fünf*. The mascot is a cognate pair. Language in dialogue with itself.
//
// **How she is built.** The Heft's materials and nothing else *(2026-11-26)*: the
// study card's white for her body, the Heft's blue-black ink for her one outline, the
// *die* highlighter for her wing (she is *die Gans*, and every noun in Lexi wears its
// article's highlighter), and her own coral for beak and feet. Every shape is drawn twice, ink first
// and then fill, so the outline runs once around the whole silhouette the way a
// sticker's does. No gradient, no texture: she has to survive 24 px.
//
// The shapes are in `src/lib/gans.ts`, which the app draws from too (2026-12-27).
// `about.ts` inlines her; `--write` saves the pose sheet the README shows.
import { writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { gans, footprints, PAPER, type Pose } from '../../src/lib/gans.ts';

export * from '../../src/lib/gans.ts';

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href && process.argv.includes('--write')) {
  const out = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'design', 'mascot');
  mkdirSync(out, { recursive: true });
  const poses: Pose[] = ['stand', 'talk', 'alarm', 'tilt'];
  for (const p of poses) writeFileSync(join(out, `gans-${p}.svg`), gans({ pose: p, label: `Gans, ${p}` }).replace('<svg ', '<svg width="480" height="472" ') + '\n');
  const sheet = poses.map((p, i) =>
    `<g transform="translate(${i * 250} 0)">${gans({ pose: p }).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')}</g>`).join('');
  writeFileSync(join(out, 'sheet.svg'),
    `<svg xmlns="http://www.w3.org/2000/svg" width="2000" height="472" viewBox="0 -8 1000 236"><rect x="0" y="-8" width="1000" height="236" fill="${PAPER}"/>${sheet}</svg>\n`);
  writeFileSync(join(out, 'footprints.svg'), footprints().replace('<svg ', '<svg width="112" height="92" xmlns="http://www.w3.org/2000/svg" ') + '\n');
  console.log(`gans: wrote ${poses.length + 2} files to ${out}`);
}
