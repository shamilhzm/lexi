// The deploy builds on Vercel from what `.vercelignore` lets through, not from git.
// CI builds from git, so a build-time import that Vercel never receives passes CI
// and fails every deploy — which is what happened on 2026-09-27. This pins the one
// invariant that matters: every relative import in `vite.config.ts` is uploaded.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { vercelIgnore } from './vercelignore.ts';

const ignored = vercelIgnore();

describe('.vercelignore', () => {
  const imports = [...readFileSync('vite.config.ts', 'utf8').matchAll(/from '\.\/([^']+)'/g)].map((m) => m[1]);

  it('uploads every file vite.config.ts imports', () => {
    expect(imports.length).toBeGreaterThan(0);
    expect(imports.filter(ignored)).toEqual([]);
  });

  // 2026-11-21: `npm run build` began running `scripts/pages/build.ts` after vite,
  // and the deploy failed with "Cannot find module" while CI passed. So: every file
  // the build script runs, every relative import of those, and the data files they
  // read from beside themselves.
  it('uploads every file `npm run build` runs, and what those import and read', () => {
    const build = JSON.parse(readFileSync('package.json', 'utf8')).scripts.build as string;
    const run = [...build.matchAll(/node\s+(\S+\.(?:ts|js|mjs))/g)].map((m) => m[1]);
    expect(run).toContain('scripts/pages/build.ts');
    const needed = run.flatMap((f) => {
      const dir = f.split('/').slice(0, -1).join('/');
      const src = readFileSync(f, 'utf8');
      const local = [...src.matchAll(/from '(\.\.?\/[^']+)'/g)].map((m) => join(dir, m[1]));
      const beside = [...src.matchAll(/join\(HERE, '([^']+)'\)/g)].map((m) => join(dir, m[1]));
      return [f, ...local, ...beside];
    });
    expect(needed).toContain('scripts/pages/published.txt');
    expect(needed.filter(ignored)).toEqual([]);
  });

  it('still keeps the corpus pipeline and raw data out of the upload', () => {
    expect(ignored('scripts/corpus/validate.ts')).toBe(true);
    expect(ignored('scripts/corpus/data/raw/leipzig.txt')).toBe(true);
    expect(ignored('scripts/marketing/og-image.ts')).toBe(true);
    expect(ignored('scripts/pages/measure.ts')).toBe(true);
    expect(ignored('src/main.tsx')).toBe(false);
  });

  // `costs.ts` §5 walks the tree with this matcher. It once had its own, over bare
  // names, and reported the corpus dumps as uploaded (2026-12-14).
  it('answers for directories the way the walk asks', () => {
    expect(ignored('scripts/corpus')).toBe(true);
    expect(ignored('scripts/marketing')).toBe(false);
    expect(ignored('scripts/marketing/og-image.ts')).toBe(true);
    expect(ignored('scripts/pages/about.css')).toBe(false);
    expect(ignored('src/components/.DS_Store')).toBe(true);
    expect(ignored('public/data/vocab.json')).toBe(false);
  });
});
